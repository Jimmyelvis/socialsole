import React, { useEffect } from 'react'
import Spinner from "components/common/Spinner";
import { CardPost } from "components/ui/cards/CardPost";
import useFadeIn from "hooks/useFadin";


export const Trending = ({ 
  post: { posts, loading },
  profile
}) => {
  const [style, isVisible , setIsVisible] = useFadeIn(2000);

 
  useEffect(() => {
    setIsVisible(true);

  }, []);

  const availablePosts = Array.isArray(posts) ? posts : [];
  const renderPosts = (sortBy) => [...availablePosts]
    .sort((left, right) => (right[sortBy]?.length || 0) - (left[sortBy]?.length || 0))
    .slice(0, 5)
    .map((item) => (
      <CardPost
        key={item._id}
        id={item._id}
        author={item.user}
        date={item.date}
        headline={item.headline}
        excerpt={item.text}
        likesNumber={item.likes?.length || 0}
        commentsNumber={item.comments?.length || 0}
        postImage={item.headerimage}
        useSavesList={profile && profile.lists}
        contentId={item._id}
        variant="community"
      />
    ));

  return (
    <div className="trending" style={style} >
      <div className="pageheading">
        <h2 className="heading-2">Trending</h2>
      </div>

        <div className="most-liked">

          <h3 className="heading-3">Most Liked</h3>
          {loading ? <Spinner /> : renderPosts("likes")}
        </div>

        <div className="most-commented">
          <h3 className="heading-3">Most Commented</h3>
          {loading ? <Spinner /> : renderPosts("comments")}
        </div>
    
    </div>
  );
};
