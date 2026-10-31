import React from "react";
import { Panel } from "components/ui/Panel";
import { Link } from 'react-router-dom';
import { getFormattedDate } from "utils/formatDate";

export const HorizontalCard = ({
  imgBg, headline, contentId, author, date
}) => {
  return (
    <Panel className="h-card">

      <div className="content">

        <div className="left">
          <img src={imgBg} alt="" />
        </div>

        <div className="right">
          <h3 className="heading-3 headline">
            <Link to={`/article/${contentId}`}>{headline}</Link>
          </h3>
          <div className="article-editorial__meta">
            {author?.name && <span>{author.name}</span>}
            {date && <time dateTime={new Date(date).toISOString()}>{getFormattedDate(date)}</time>}
          </div>
        </div>

      </div>



    </Panel>
  );
};
