import React from 'react'
import { Panel } from 'components/ui/Panel'
import { Author } from './Author'
import { CardPicOverlay } from 'components/ui/cards/CardPicOverlay'
import { SneakerCard } from 'components/ui/cards/SneakerCard'
import { ArticleCard } from 'components/ui/cards/ArticleCard'
import parse from 'html-react-parser';
import { Link } from 'react-router-dom'

/** Labels for the content-type tag shown on each card. */
const TYPE_LABELS = { post: 'Post', sneaker: 'Sneaker', article: 'Article' }

/**
 * One entry in the dashboard feed. The layout follows the entry's `type`:
 * "post" shows its header image and text, "sneaker" shows the sneaker photo
 * card, and anything else is treated as an article. The header row pairs the
 * author with a type tag (styled per type through the modifier class).
 */
export const TimelineCard = ({ 
  _id, type, headerimage, mainimage, text, model,
  colorway, year, date, user, headline, fullheaderimage
}) => {
  return (
    <Panel className={`time-line-card time-line-card--${type}`} key={_id}>
      <div className="time-line-card__header">
        <Author
          user={user}
          model={model}
          type={type}
          date={date}
          headline={headline}
        />

        <span className={`time-line-card__tag time-line-card__tag--${type}`}>
          {TYPE_LABELS[type] || 'Article'}
        </span>
      </div>

      <div className="card-content">
        {
          type === 'post' ? 
          (
            <div className="post">
              <div className="header-image">
                <Link to={`/post/${_id}`}>
                  <img src={headerimage} alt="" />
                </Link>
              </div>

              <div className='text'>
                {
                parse(text)
                }
              </div>
            </div>
          ) : type === 'sneaker' ?
          (
            <SneakerCard 
              imgBg={mainimage}
              year={year}
              colorway={colorway}
              model={model}
              author={false}
              contentId={_id}
            />
          ) : (
            <ArticleCard
              imgBg={fullheaderimage}
              headline={headline}
              author={false}
            />
            
          )
        }
      </div>

    </Panel>
  )
}
