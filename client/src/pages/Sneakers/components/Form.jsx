import React, { useEffect, useRef } from 'react'
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import TextFieldGroup from "components/ui/Forms/TextFieldGroup";
import { Button } from 'components/ui/buttons';
import{ Panel } from "components/ui/Panel";
import postIcon from "assets/img/icons/icon-create-edit.svg";
import sneakerIcon from "assets/img/icons/icon-sneaker.svg";
import articleIcon from "assets/img/icons/icon-article.svg";



export const Form = (
  { title, onSubmit, model, colorway, year, mainimage, subimage_1, subimage_2, subimage_3, subimage_4,  mainUploadWidget, sub1_UploadWidget, sub2_UploadWidget, sub3_UploadWidget, sub4_UploadWidget, onChange, text, handleChange, tags, editPage, matchUrl, description, dashboard, onCancel, onRemoveImage, imageInfo, uploadError, errors = {}, submitting }
  ) => {
  const editorRef = useRef(null);
  const fieldErrors = errors || {};

  // Label Quill's editable region and generated controls without changing its toolbar behavior.
  useEffect(() => {
    if (!dashboard || editPage || !editorRef.current) return;
    const editor = editorRef.current.getEditor().root;
    editor.setAttribute("role", "textbox");
    editor.setAttribute("aria-multiline", "true");
    editor.setAttribute("aria-labelledby", "create-sneaker-details-label");
    editor.setAttribute("aria-invalid", fieldErrors.text ? "true" : "false");
    if (fieldErrors.text) editor.setAttribute("aria-describedby", "create-sneaker-text-error");
    else editor.removeAttribute("aria-describedby");
    const toolbar = editor.closest(".quill")?.querySelector(".ql-toolbar");
    const labels = { ".ql-bold": "Bold", ".ql-italic": "Italic", ".ql-underline": "Underline", ".ql-link": "Insert link", '.ql-list[value="ordered"]': "Numbered list", '.ql-list[value="bullet"]': "Bulleted list", ".ql-clean": "Clear formatting" };
    if (toolbar) Object.entries(labels).forEach(([selector, label]) => {
      const button = toolbar.querySelector(selector);
      if (button) { button.setAttribute("aria-label", label); button.setAttribute("title", label); }
    });
  }, [dashboard, editPage, fieldErrors.text]);

  // The standalone create and edit callers keep their original presentation and props.
  if (dashboard && !editPage) {
    const gallery = [
      { field: "subimage_1", image: subimage_1, upload: sub1_UploadWidget },
      { field: "subimage_2", image: subimage_2, upload: sub2_UploadWidget },
      { field: "subimage_3", image: subimage_3, upload: sub3_UploadWidget },
      { field: "subimage_4", image: subimage_4, upload: sub4_UploadWidget },
    ];
    const filename = imageInfo && imageInfo.original_filename
      ? `${imageInfo.original_filename}${imageInfo.format ? `.${imageInfo.format}` : ""}` : null;
    const details = imageInfo ? [
      typeof imageInfo.bytes === "number" ? `${(imageInfo.bytes / 1024 / 1024).toFixed(2)} MB` : null,
      imageInfo.width && imageInfo.height ? `${imageInfo.width} x ${imageInfo.height}` : null,
    ].filter(Boolean).join(" | ") : "";

    return (
      <Panel className="create-post create-sneaker">
        {/* The dashboard owns the shell; this header only switches creation destinations. */}
        <header className="create-post__header">
          <div>
            <h2 className="heading-2 create-post__title">Add a Sneaker</h2>
            <p>Add a pair to your collection. It appears on your profile and gets its own page.</p>
          </div>
          <nav className="create-post__modes" aria-label="Creation modes">
            <Button to="/createpost" className="create-post__mode"><img src={postIcon} alt="" />Post</Button>
            <Button type="button" className="create-post__mode is-active" aria-current="page"><img src={sneakerIcon} alt="" />Sneaker</Button>
            <Button to="/createarticle" className="create-post__mode"><img src={articleIcon} alt="" />Article</Button>
          </nav>
        </header>

        <form onSubmit={onSubmit}>
          {/* Main image metadata is shown only when Cloudinary returned it. */}
          <section className="create-post__image" aria-labelledby="create-sneaker-image-label">
            <span id="create-sneaker-image-label" className="create-post__label">Main Image</span>
            <div className={`create-post__preview${mainimage ? " has-image" : ""}`}>
              {mainimage ? <img src={mainimage} alt="Selected main sneaker" /> : <Button primary type="button" onClick={mainUploadWidget}>Upload an image</Button>}
            </div>
            {mainimage && <div className="create-post__image-strip">
              <div className="create-post__image-info">{filename && <strong>{filename}</strong>}{details && <span>{details}</span>}</div>
              <div className="create-post__image-actions">
                <Button type="button" className="create-post__replace" onClick={mainUploadWidget}>Replace</Button>
                <Button type="button" className="create-post__remove" onClick={() => onRemoveImage("mainimage")}>Remove</Button>
              </div>
            </div>}
            <p className="create-post__help">The main image appears on the sneaker detail page.</p>
            {uploadError && <p className="create-post__error" role="alert">{uploadError}</p>}
            {fieldErrors.mainimage && <p className="create-post__error" role="alert">{fieldErrors.mainimage}</p>}
          </section>

          {/* Four independently addressable slots match the existing API and retain their order. */}
          <section className="create-sneaker__gallery" aria-labelledby="create-sneaker-gallery-label">
            <span id="create-sneaker-gallery-label" className="create-post__label">Additional images <span className="create-sneaker__optional">- optional</span></span>
            <div className="create-sneaker__gallery-grid">
              {gallery.map(({ field, image, upload }, index) => <div className="create-sneaker__slot" key={field}>
                {image ? <>
                  <img src={image} alt={`Additional sneaker ${index + 1}`} />
                  <Button type="button" className="create-sneaker__gallery-remove" onClick={() => onRemoveImage(field)} aria-label={`Remove additional image ${index + 1}`}>Remove</Button>
                </> : <Button type="button" className="create-sneaker__gallery-add" onClick={upload} aria-label={`Add additional image ${index + 1}`}>Add image</Button>}
              </div>)}
            </div>
            <p className="create-post__help">Up to four additional images.</p>
          </section>

          {/* Existing fields retain their names and input behavior; unsupported Brand is not submitted. */}
          <div className="create-sneaker__fields">
            {[
              { name: "model", label: "Model", value: model, placeholder: "Your sneaker model" },
              { name: "colorway", label: "Colorway", value: colorway, placeholder: "The sneaker color name" },
              { name: "brand", label: "Brand", value: "", placeholder: "Not available", disabled: true },
              { name: "year", label: "Year", value: year, placeholder: "Release year" },
            ].map((field) => <div className="create-post__field" key={field.name}>
              <label className="create-post__label" htmlFor={`create-sneaker-${field.name}`}>{field.label}</label>
              <TextFieldGroup id={`create-sneaker-${field.name}`} name={field.name} value={field.value} placeholder={field.placeholder} onChange={onChange} disabled={field.disabled} aria-invalid={Boolean(fieldErrors[field.name])} aria-describedby={field.name === "brand" ? "create-sneaker-brand-help" : fieldErrors[field.name] ? `create-sneaker-${field.name}-error` : undefined} />
              {field.name === "brand" && <p id="create-sneaker-brand-help" className="create-post__help">Brand is not supported by the current sneaker fields.</p>}
              {fieldErrors[field.name] && <p id={`create-sneaker-${field.name}-error`} className="create-post__error" role="alert">{fieldErrors[field.name]}</p>}
            </div>)}
          </div>

          <div className="create-sneaker__details">
            <div className="create-post__field create-post__body">
              <span id="create-sneaker-details-label" className="create-post__label">Additional Details <span className="create-sneaker__optional">- optional</span></span>
              <ReactQuill ref={editorRef} placeholder="Start writing..." value={text} onChange={handleChange} />
              {fieldErrors.text && <p id="create-sneaker-text-error" className="create-post__error" role="alert">{fieldErrors.text}</p>}
            </div>
            {/* List saving needs a persisted sneaker ID and is available after creation. */}
            <div className="create-post__field">
              <span className="create-post__label">Additional Options <span className="create-sneaker__optional">- optional</span></span>
              <label className="create-sneaker__list-label" htmlFor="create-sneaker-lists">Add to Lists - optional</label>
              <TextFieldGroup id="create-sneaker-lists" value="" placeholder="Available after adding a sneaker" disabled aria-describedby="create-sneaker-lists-help" />
              <p id="create-sneaker-lists-help" className="create-post__help">Save the sneaker to a list after it has been added.</p>
            </div>
          </div>

          {/* The API splits this text on commas; no chip conversion is introduced. */}
          <div className="create-post__field create-sneaker__tags">
            <label className="create-post__label" htmlFor="create-sneaker-tags">Tags</label>
            <TextFieldGroup id="create-sneaker-tags" name="tags" value={tags} onChange={onChange} placeholder="Nike, New Balance, Jordans" aria-invalid={Boolean(fieldErrors.tags)} aria-describedby={fieldErrors.tags ? "create-sneaker-tags-help create-sneaker-tags-error" : "create-sneaker-tags-help"} />
            <p id="create-sneaker-tags-help" className="create-post__help">Separate tags with commas. Tags connect this sneaker to related content across the site.</p>
            {fieldErrors.tags && <p id="create-sneaker-tags-error" className="create-post__error" role="alert">{fieldErrors.tags}</p>}
          </div>

          {fieldErrors.general && <p className="create-post__error" role="alert">{fieldErrors.general}</p>}
          {/* Draft and preview workflows do not exist; only Add Sneaker submits. */}
          <footer className="create-post__footer">
            <Button type="button" className="create-post__cancel" onClick={onCancel}>Cancel</Button>
            <Button type="button" className="create-post__draft" disabled title="Drafts are not available">Save Draft</Button>
            <Button type="button" primaryDarker disabled title="Preview is not available">Preview</Button>
            <Button type="submit" primary disabled={submitting}>{submitting ? "Adding..." : "Add Sneaker"}</Button>
          </footer>
        </form>
      </Panel>
    );
  }

  return (
    <div className="container">
      <Panel className="create-edit-body">
        <h2 className="heading-2">{title}</h2>

        <div className="card-body">
          <form onSubmit={onSubmit}>
            <div className="uploadpreview" style={{ margin: "0 auto" }}>
              <p className="description">{description}</p>

              <div className="imgPreview">{mainimage === "" ? "  " : <img src={mainimage} alt="..." />}</div>

              <div className="upload-btn">
                <Button primary type="button" id="upload_widget" onClick={mainUploadWidget}>
                  Upload a main Image
                </Button>
              </div>

              <div className="subImagesRow">
                <div className="additional-img">
                  <div className="imgholder">{subimage_1 === "" ? "  " : <img src={subimage_1} alt="..." />}</div>

                  <Button primary type="button" id="upload_widget" onClick={sub1_UploadWidget}>
                    Upload 2nd Image
                  </Button>
                </div>

                <div className="additional-img">
                  <div className="imgholder">{subimage_2 === "" ? "  " : <img src={subimage_2} alt="..." />}</div>

                  <Button primary type="button" id="upload_widget" onClick={sub2_UploadWidget}>
                    Upload 3rd Image
                  </Button>
                </div>

                <div className="additional-img">
                  <div className="imgholder">{subimage_3 === "" ? "  " : <img src={subimage_3} alt="..." />}</div>

                  <Button primary type="button" id="upload_widget" onClick={sub3_UploadWidget}>
                    Upload 4th Image
                  </Button>
                </div>

                <div className="additional-img">
                  <div className="imgholder">{subimage_4 === "" ? "  " : <img src={subimage_4} alt="..." />}</div>
    
                  <Button primary type="button" id="upload_widget" onClick={sub4_UploadWidget}>
                    Upload 5th Image
                  </Button>
                </div>
              </div>
            </div>

            <div className="form-group">
              <TextFieldGroup placeholder="Sneaker Model" name="model" value={model} onChange={onChange} />

              <TextFieldGroup placeholder="Sneaker Colorway" name="colorway" value={colorway} onChange={onChange} />

              <TextFieldGroup placeholder="Year Released" name="year" value={year} onChange={onChange} />

              <ReactQuill placeholder="Additional Info" name="text" value={text} onChange={handleChange} />

              <TextFieldGroup
                placeholder="* Tags"
                name="tags"
                value={tags}
                onChange={onChange}
                info="Please use comma separated values (eg.
                        Nike, New Balance, Jordans)"
              />
            </div>

            <Button primary type="submit" disabled={submitting}>Submit</Button>

            {editPage && (
                <Button primary to={`/sneaker/${matchUrl}`} className="mx-4">
                  Back to Sneaker
                </Button>
            )}
          </form>
        </div>
      </Panel>
    </div>
  );
}
