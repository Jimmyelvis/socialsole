import React from 'react'
import { HorizontalCard } from 'components/ui/cards/HorizontalCard'

export const Editorials = ({
  articles = []
}) => {
  const editorials = articles
    .filter((article) => article.newstype === "editorial")
    .slice(0, 5);

  return (
    <div className="editorials">
      {editorials.map((article, index) => (
        <HorizontalCard
          key={article._id}
          author={article.user}
          date={article.date}
          headline={article.headline}
          imgBg={article.fullheaderimage}
          contentId={article._id}
          index={index}
        />
      ))}
      {!editorials.length && <p className="articles-empty">Editorial stories will appear here.</p>}
    </div>
  )
}
