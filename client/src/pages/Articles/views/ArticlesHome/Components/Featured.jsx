import React from 'react'
import { ArticleCard } from "components/ui/cards/ArticleCard";


export const Featured = ({
  articles = []
}) => {
  const featuredArticles = [...articles]
    .filter((article) => article.featured > 0)
    .sort((first, second) => first.featured - second.featured)
    .slice(0, 3);

  return (
    <div className="featured-articles">
      {featuredArticles.map((article, index) => (
        <ArticleCard
          key={article._id}
          author={article.user}
          headline={article.headline}
          excerpt={article.text}
          imgBg={article.fullheaderimage}
          contentId={article._id}
          index={index}
        />
      ))}
      {!featuredArticles.length && <p className="articles-empty">No featured stories match these filters.</p>}
    </div>
  )
}
