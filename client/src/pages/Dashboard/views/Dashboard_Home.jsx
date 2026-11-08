import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { connect } from "react-redux";
import { getCurrentProfile, deleteAccount, getFriends } from "actions/profileActions";
import { Dashboardtabs } from "../components/Tabs2";
import { DashboardHeader } from "../components/DashboardHeader";
import { DashboardView } from "../components/DashBoardView";
import Spinner from "components/common/Spinner";
import { useDocumentTitle } from "hooks/useDocumentTitle";
import { FullImageHeader } from "components/ui/headers/fullImageHeader";
import { Saved_lists_widget } from "../components/widgets/Saved_lists_widget";
import { Who_to_follow_widget } from "../components/widgets/Who_to_follow_widget";
import { Recent_activity_widget } from "../components/widgets/Recent_activity_widget";
import { Filter_section } from "../components/Filter_section";

const Dashboard = ({ getCurrentProfile, deleteAccount, getFriends, auth, profile: { profile, loading, friends } }) => {
  /* State Variables */
  const [currentView, setCurrentView] = useState("timeline");
  const { user } = auth;

  useDocumentTitle("Your Dashboard");

  useEffect(() => {
    getCurrentProfile();
  }, []);

  useEffect(() => {
    if (profile) {
      getFriends();
    }
  }, [profile]);

  const onDeleteClick = (e) => {
    deleteAccount();
  };

  console.log(profile);
  return (
    <div className="dashboard ">
      {loading && profile === null ? (
        <Spinner />
      ) : (
        <React.Fragment>
          <FullImageHeader
            image={profile?.profilephoto || "/path/to/your/image.jpg"}
            variant="dashboard"
            overlay={false}
          />

          <DashboardHeader
            profile={profile}
            loading={loading}
            user={user}
            friends={friends}
          />

          <Dashboardtabs setCurrentView={(currentView) => setCurrentView(currentView)} />

          <Filter_section setCurrentView={(currentView) => setCurrentView(currentView)} />
          <DashboardView
            currentView={currentView}
            profile={profile}
            loading={loading}
            user={user}
          />
          <Saved_lists_widget />
          <Who_to_follow_widget />
          <Recent_activity_widget />
        </React.Fragment>
      )}
    </div>
  );
};

const mapStateToProps = (state) => ({
  profile: state.profile,
  auth: state.auth,
});

export const Dashboard_Home = connect(mapStateToProps, { getCurrentProfile, deleteAccount, getFriends })(Dashboard);
