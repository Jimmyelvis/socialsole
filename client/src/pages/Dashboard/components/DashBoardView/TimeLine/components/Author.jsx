import React from 'react'
import { Avatar } from 'components/ui/avatar'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime';

// Registers the plugin that adds .fromNow(); done once here instead of during render.
dayjs.extend(relativeTime);

/**
 * Author line of a timeline card: avatar, the entry's title (post/article
 * headline or sneaker model) and "name - time ago".
 */
export const Author = ({ user, model, type, headline, date }) => {
  return (
    <div className='author'>

      <div className="avatar-holder">
        <Avatar avatar={user && user.avatar} />
      </div>

      <div className="info">
        <h3 className="heading-3 title">
          {
            type  === 'post' ? 
            `${headline}`:
            type === 'article' ? `${headline}` :
            `${model}`
          }
        </h3>

        {/* Not a heading: it is a byline. The heading-3 class is kept so existing card styles still apply. */}
        <p className="heading-3 name-date">

          <span className="name">
            {user && user.name}
          </span>
       
          <span className="separator"> - </span>

          <span className="date">
            {dayjs(date).fromNow()}
          </span>
        </p>
      </div>
    </div>
  )
}
