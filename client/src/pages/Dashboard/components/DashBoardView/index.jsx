import React from 'react'
import { TimeLine } from './TimeLine'
import { YourComments } from './Yourcomments'
import { LikedContent } from '../LikedContent'
import { SavedContent } from './SavedContent'
import { Notifications } from './Notifications'
import { Create_Post } from './Create/post'
import { Createarticle } from './Create/article'
import { Createsneaker } from './Create/sneaker'


/**
 *  The parent container (Dashboard Home) will hold the view state
 * ie.. (currentView), and the useSate function (changeCurrentView).
 * The function will be to the DashboardTabs component as a prop.
 * 
 * The DashboardTabs component will hold the links to the different
 * views. When a link is clicked, the changeCurrentView function will
 * be called, and the currentView state will be updated, in the parent.
 * 
 * The currentView state will be passed to the DashboardView component,
 * this component will use a switch statement to determine which view
 * should be rendered.
 *
 * The timeline controls (`filters`) and the timeline request state
 * (`timelineStatus`) are owned by the parent and only used by the timeline view.
 */



export const DashboardView = ({ currentView, profile, loading, user, filters, timelineStatus, onResetFilters, onShowView }) => {


  const getView = () => {

    switch (currentView) {
      case "timeline":
        return <TimeLine profile={profile} loading={loading} user={user} filters={filters} status={timelineStatus} onResetFilters={onResetFilters} />
      case "your-comments":
        return <YourComments profile={profile} loading={loading} user={user} />
      case "liked-content":
        return <LikedContent />
      case "saved-content":
        return <SavedContent />
      case "notifications":
        return <Notifications />
      case "create-post":
        return <Create_Post onCancel={() => onShowView("timeline")} />
      case "create-article":
        return <Createarticle />
      case "create-sneaker":
        return <Createsneaker onCancel={() => onShowView("timeline")} />
      default:
        return <TimeLine />
    }
  }

  return (
    <div className='dash-view'>
      {getView()}
    </div>
  )
}
