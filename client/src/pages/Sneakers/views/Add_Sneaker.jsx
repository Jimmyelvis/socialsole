import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addSneaker } from "actions/sneakerActions";
import { getCurrentProfile } from "actions/profileActions";
import { Widgetsetting } from "components/common/Cloudinary";
import { Form } from "../components/Form";
import "react-quill/dist/quill.snow.css";
import { useDocumentTitle } from "hooks/useDocumentTitle";


export const AddSneaker = ({ getCurrentProfile, addSneaker, auth, profile: { profile }, errors, dashboard, onCancel }) => {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    mainimage: "",
    model: "",
    text: "",
    tags: "",
    year: "",
    avatar: "",
    colorway: "",
    subimage_1: "",
    subimage_2: "",
    subimage_3: "",
    subimage_4: "",
  });

  const { mainimage, model, text, tags, year, colorway, subimage_1, subimage_2, subimage_3, subimage_4 } = values;
  const [imageInfo, setImageInfo] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const uploadVersions = useRef({});
  const mounted = useRef(true);

  useDocumentTitle("Add a Sneaker From Your Collection");

  useEffect(() => {
    getCurrentProfile();
    return () => { mounted.current = false; };
  }, []);

  /** Preserve the established payload and detail-page navigation; keep values on failure. */
  const onSubmit = (e) => {
    e.preventDefault();
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    const { user } = auth;

    const newSneaker = {
      mainimage: mainimage,
      model: model,
      text: text,
      year: year,
      tags: tags,
      colorway: colorway,
      subimage_1: subimage_1,
      subimage_2: subimage_2,
      subimage_3: subimage_3,
      subimage_4: subimage_4,
      name: user.name,
      avatar: profile.avatar,
    };

    Promise.resolve(addSneaker(newSneaker, navigate)).finally(() => {
      submittingRef.current = false;
      if (mounted.current) setSubmitting(false);
    });
  };

  /** Each Cloudinary callback updates only its fixed API slot, even after later edits. */
  const uploadImage = (field, e) => {
    e.preventDefault();
    setUploadError("");
    if (!window.cloudinary || !window.cloudinary.openUploadWidget) {
      setUploadError("Image upload is currently unavailable. Please try again later.");
      return;
    }
    const version = (uploadVersions.current[field] || 0) + 1;
    uploadVersions.current[field] = version;

    window.cloudinary.openUploadWidget(Widgetsetting(), (error, result) => {
      if (!mounted.current || uploadVersions.current[field] !== version) return;
      if (error || (result && result.event === "success" && (!result.info || !result.info.url))) {
        setUploadError("Image upload failed. Please try again.");
      } else if (result && result.event === "success") {
        const { url, original_filename, format, bytes, width, height } = result.info;
        setValues((current) => ({ ...current, [field]: url }));
        // Only main-image metadata is displayed; it is not part of the API payload.
        if (field === "mainimage") setImageInfo({ original_filename, format, bytes, width, height });
      }
    });
  };

  /** Remove one local selection and invalidate any older callback for that slot. */
  const removeImage = (field) => {
    uploadVersions.current[field] = (uploadVersions.current[field] || 0) + 1;
    setValues((current) => ({ ...current, [field]: "" }));
    if (field === "mainimage") setImageInfo(null);
    setUploadError("");
  };

  /** Text fields retain the server's existing names and comma-separated tags. */
  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  /** Quill supplies stored HTML directly. */
  const handleChange = (value) => {
    setValues((current) => ({ ...current, text: value }));
  };

  if (!profile) {
    // Redirect the user or render a loading state if the profile is not available
    return null;
  }

  return (
    <React.Fragment>
      <Form
        onSubmit={onSubmit}
        model={model}
        colorway={colorway}
        year={year}
        text={text}
        tags={tags}
        mainimage={mainimage}
        subimage_1={subimage_1}
        subimage_2={subimage_2}
        subimage_3={subimage_3}
        subimage_4={subimage_4}
        onChange={onChange}
        handleChange={handleChange}
        sub1_UploadWidget={(event) => uploadImage("subimage_1", event)}
        sub2_UploadWidget={(event) => uploadImage("subimage_2", event)}
        sub3_UploadWidget={(event) => uploadImage("subimage_3", event)}
        sub4_UploadWidget={(event) => uploadImage("subimage_4", event)}
        mainUploadWidget={(event) => uploadImage("mainimage", event)}
        dashboard={dashboard}
        onCancel={onCancel}
        onRemoveImage={removeImage}
        imageInfo={imageInfo}
        uploadError={uploadError}
        errors={errors}
        submitting={submitting}
        title="Post a Sneaker from your collection"
        description={
          <>
            Upload some pictures for your sneaker <br />
            You can include a main photo and up to four additional photos
          </>
        }
      />
    </React.Fragment>
  );
};

const mapStateToProps = (state) => ({
  auth: state.auth,
  sneaker: state.sneaker,
  profile: state.profile,
  errors: state.errors,
});

export const Add_Sneaker = connect(mapStateToProps, { addSneaker, getCurrentProfile })(AddSneaker);
