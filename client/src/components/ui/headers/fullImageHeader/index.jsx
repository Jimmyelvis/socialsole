import className from "classnames";
import React, { useState } from "react";

/*
  Full-width hero header with a background image. Children render on top of it.
  With randomBg, one image from imgs is used; otherwise the image prop is used.
*/
export const FullImageHeader = ({ 
  image, children, randomBg = false,
  imgs = [],
  ...rest 
}) => {
  // Lazy initializer runs once on mount, so re-renders never re-roll the image (this caused the flash).
  const [bgImg] = useState(() =>
    randomBg && imgs.length ? imgs[Math.floor(Math.random() * imgs.length)] : image
  );

  const classes = className("fullimageheader", rest.className);

  return (
    <div className={`fullimageheader ${classes}`}>
      <div className="header-info">
        {children}
      </div>
     
      <div className="overlay"></div>
      <img src={bgImg} alt="" />
    </div>
  );
};
