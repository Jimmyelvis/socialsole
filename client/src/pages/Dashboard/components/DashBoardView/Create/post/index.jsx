import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addPost } from "actions/postActions";
import { getCurrentProfile } from "actions/profileActions";
import { Widgetsetting } from "components/common/Cloudinary";
import { Form } from "./components/Form";
import { useDocumentTitle } from "hooks/useDocumentTitle";


/*
  Component for displaying and implementing the ability
  to create a post. This component is protected by a private
  route which checks to see if an user is logged in
*/

const CreatePost = ({
  getCurrentProfile,
  addPost,
  auth,
  errors,
  profile: { profile },
  onCancel,
}) => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    headerimage: "",
    headline: "",
    text: "",
    tags: "",
    imageInfo: null,
  });
  const [uploadError, setUploadError] = useState("");

  const { headerimage, headline, text, tags, imageInfo } = values;

  useDocumentTitle("Create A New Post");

  useEffect(() => {
    getCurrentProfile();
  }, []);

  /** Submit the existing API payload; validation errors are returned through Redux. */
  const onSubmit = (e) => {
    e.preventDefault();

    const { user } = auth;

    const newPost = {
      headerimage: headerimage,
      headline: headline,
      text: text,
      name: user.name,
      avatar: user.avatar,
      tags: tags,
    };

    addPost(newPost, navigate);
  };

  /** Keep the existing image on cancellation or failure, and retain only returned metadata. */
  const fileselectedhandler = (e) => {
    e.preventDefault();
    setUploadError("");

    if (!window.cloudinary || !window.cloudinary.openUploadWidget) {
      setUploadError("Image upload is currently unavailable. Please try again later.");
      return;
    }

    window.cloudinary.openUploadWidget(Widgetsetting(), (error, result) => {
      if (error) {
        setUploadError("Image upload failed. Please try again.");
        return;
      }
      if (result && result.event === "success") {
        if (!result.info || !result.info.url) {
          setUploadError("Image upload did not return an image URL. Please try again.");
          return;
        }
        const { url, original_filename, format, bytes, width, height } = result.info;
        // A late upload must not overwrite edits made while the widget was open.
        setValues((current) => ({
          ...current,
          headerimage: url,
          imageInfo: { original_filename, format, bytes, width, height },
        }));
      }
    });
  };

  /** Clear the form selection only; the Cloudinary asset is not deleted. */
  const removeImage = () => {
    setValues((current) => ({ ...current, headerimage: "", imageInfo: null }));
    setUploadError("");
  };

  /** Update the existing headline and comma-separated tags fields. */
  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  /** ReactQuill supplies HTML directly rather than an input event. */
  const handleChange = (value) => {
    setValues((current) => ({ ...current, text: value }));
  };

  if (!profile) {
    return null;
  }

  return (
    <React.Fragment>
      <Form
        onSubmit={onSubmit}
        onChange={onChange}
        handleChange={handleChange}
        fileselectedhandler={fileselectedhandler}
        headerimage={headerimage}
        headline={headline}
        text={text}
        tags={tags}
        title="Create a Post"
        errors={errors}
        imageInfo={imageInfo}
        uploadError={uploadError}
        onRemoveImage={removeImage}
        onCancel={onCancel}
      />
    </React.Fragment>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  errors: state.errors,
  profile: state.profile,
});

export const Create_Post = connect(mapStateToProps, {
  addPost,
  getCurrentProfile,
})(CreatePost);
