import React, { useState } from 'react'
import { Panel } from "components/ui/Panel";


export const Filter_section = ({ setCurrentView }) => {

    const [activeLink, setActiveLink] = useState("Timeline");

   const linkSet = [
    {
      name: "Timeline",
      onClick: () => {
        setCurrentView("timeline");
        setActiveLink("Timeline");
      },
    },
    {
      name: "Your Comments",
      onClick: () => {
        setCurrentView("your-comments");
        setActiveLink("Your Comments");
      },
    },
    {
      name: "You Liked",
      onClick: () => {
        setCurrentView("you-liked");
        setActiveLink("You Liked");
      },
    },
    {
      name: "Saved Content",
      onClick: () => {
        setCurrentView("saved-content");
        setActiveLink("Saved Content");
      },
    },
  ];


  

  return (
    <div className="filter-section">
      {linkSet.map((item, index) => (
        <button
          key={index}
          className={`filter-link ${activeLink === item.name ? "active" : ""}`}
          onClick={item.onClick}
        >
          {item.name}
        </button>
      ))}
    </div>
  )
}