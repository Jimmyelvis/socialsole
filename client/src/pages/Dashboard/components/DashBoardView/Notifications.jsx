import React from 'react'
import { Panel } from 'components/ui/Panel'

/**
 * Notifications view (opened by "View Notifications").
 *
 * The backend has no notifications API yet, so this shows an honest empty
 * state instead of pretending to have data.
 */
export const Notifications = () => {
  return (
    <Panel className="timeline-empty">
      <h3 className="heading-3">Notifications</h3>
      <p>Notifications aren't available yet. New posts and connection requests appear in Recent Activity on the Timeline tab.</p>
    </Panel>
  )
}
