import React, { useState, useEffect } from "react";
import { Panel } from "components/ui/Panel";
import { Link } from "react-router-dom";
import { ReactComponent as ExtraMenu } from "assets/img/extra-menu-items.svg";
import { useWindowContext } from "context/windowContext";

export const Dashboardtabs = ({ setCurrentView }) => {

  const [activeLink, setActiveLink] = useState("Timeline");

  const originalSet = [
    {
      name: "Create Post",
      link: "/createpost",
      className: "btn-lightblue",
    },
    {
      name: "Create Sneaker",
      link: "/addsneaker",
      className: "btn-lightblue",
    },
    {
      name: "Create Article",
      link: "/createarticle",
      className: "btn-lightblue",
    },

    {
      name: "Edit Profile",
      link: "/edit-profile",
      className: "btn-darkblue",
    },
    {
      name: "View Notifications",
      className: "btn-darkblue",
      // onClick: () => {
      //   setCurrentView("view-notifications");
      //   setActiveLink("View Notifications")
      // },
    },
  ];

  const nextSet = [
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

 


  const getActiveLink = (link) => {
    return activeLink === link ? "active" : "";
  };


  return (
    <ul className="dashboard-tabs">
      {originalSet.map((item, index) => {
        if (item.link) {
          return (
            <li
              className={`link 
              ${item.className}
              ${getActiveLink(item.name)}`}
              key={index}
            >
              <Link
                to={item.link}
                key={index}
              >
                {item.name}
              </Link>
            </li>
          );
        } else {
          return (
            <li
              className={`link 
                ${item.className}
                ${getActiveLink(item.name)}`}
              key={index}
              onClick={item.onClick}
            >
              {item.name}
              {item.icon}
            </li>
          );
        }
      })}
    </ul>
  );
};
