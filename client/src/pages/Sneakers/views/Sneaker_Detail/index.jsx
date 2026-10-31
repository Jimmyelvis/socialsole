import React from 'react'
import { connect } from "react-redux";
import Spinner from "components/common/Spinner";
import { getCurrentProfile } from "actions/profileActions";
import { View } from "./components/view";
import { getParams } from "utils/getParams";
import { getSneaker } from "actions/sneakerActions";
import { useParams } from "react-router-dom";



export const Sneaker = ({ 
  getSneaker, getCurrentProfile, 
  sneaker: { sneaker, loading },
  auth, profile: { profile } 
}) => {

  /*Variables */
  const { user } = auth;
  let sneakerContent;

  const { id } = useParams();

  getParams(id, getSneaker, getCurrentProfile);

  /** Loading State */
  if (sneaker === null || loading || Object.keys(sneaker).length === 0) {
    sneakerContent = <Spinner />;
  } 
  
  /** If the user is not logged in, then they can only view the post, but not comment on it. */
  else if (user === null || Object.keys(user).length === 0) {
    sneakerContent = (
      <React.Fragment>
        <View sneaker={sneaker} showActions={false} />
      </React.Fragment>
    );
  } 
  
  else {

    /** If the user is logged in, but does not have a profile, so they can only view the post but not comment */
    if (profile === null || Object.keys(profile).length === 0) {
      sneakerContent = (
        <React.Fragment>
          <View sneaker={sneaker} showActions={true} />
        </React.Fragment>
      );
    } 
    
    else {
      sneakerContent = (
        <React.Fragment>
          <View sneaker={sneaker} showActions={true} />
        </React.Fragment>
      );
    }
  }

  return(
    <div className="sneakerdetail">
      {sneakerContent}
    </div>
  )
}

const mapStateToProps = (state) => ({
  sneaker: state.sneaker,
  auth: state.auth,
  profile: state.profile,
});

export const Sneaker_Detail = connect(mapStateToProps, { getSneaker, getCurrentProfile })(Sneaker);