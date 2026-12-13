import React from 'react'
import { Add_Sneaker } from 'pages/Sneakers/views/Add_Sneaker'

/** Use the existing sneaker creation container within the dashboard shell. */
export const Createsneaker = ({ onCancel }) => {
  return (
    <Add_Sneaker dashboard onCancel={onCancel} />
  )
}