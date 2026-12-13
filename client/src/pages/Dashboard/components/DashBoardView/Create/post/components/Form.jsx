import React, { useEffect, useRef } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import TextFieldGroup from "components/ui/Forms/TextFieldGroup";
import { Button } from "components/ui/buttons";
import { Panel } from "components/ui/Panel";
import postIcon from "assets/img/icons/icon-create-edit.svg";
import sneakerIcon from "assets/img/icons/icon-sneaker.svg";
import articleIcon from "assets/img/icons/icon-article.svg";

/** Render the dashboard's create form while retaining the original edit contract. */
export const Form = ({ title, onSubmit, headerimage, fileselectedhandler, headline, onChange, text, handleChange, tags, editPage, matchUrl, errors = {}, imageInfo, uploadError, onRemoveImage, onCancel }) => {
  const editorRef = useRef(null);

  // ReactQuill's label belongs on its editable element, not its outer wrapper.
  useEffect(() => {
    if (!editPage && editorRef.current) {
      const editor = editorRef.current.getEditor().root;
      editor.setAttribute("role", "textbox");
      editor.setAttribute("aria-multiline", "true");
      editor.setAttribute("aria-labelledby", "create-post-body-label");
      editor.setAttribute("aria-invalid", errors.text ? "true" : "false");
      if (errors.text) editor.setAttribute("aria-describedby", "create-post-body-error");
      else editor.removeAttribute("aria-describedby");

      // Quill generates icon-only controls without accessible names.
      const toolbar = editor.closest(".quill")?.querySelector(".ql-toolbar");
      const labels = { ".ql-bold": "Bold", ".ql-italic": "Italic", ".ql-underline": "Underline", ".ql-link": "Insert link", '.ql-list[value="ordered"]': "Numbered list", '.ql-list[value="bullet"]': "Bulleted list", ".ql-clean": "Clear formatting" };
      if (toolbar) Object.entries(labels).forEach(([selector, label]) => {
        const button = toolbar.querySelector(selector);
        if (button) {
          button.setAttribute("aria-label", label);
          button.setAttribute("title", label);
        }
      });
    }
  }, [editPage, errors.text]);

  // The legacy edit presentation remains available to callers using editPage.
  if (editPage) {
    return (
      <Panel className="create-edit-page">
        <h2 className="heading-2">{title}</h2>
        <div className="card-body">
          <form onSubmit={onSubmit}>
            <div className="uploadpreview">
              <h4 className="heading-4">Upload a picture for your post</h4>
              <div className="imgPreview"><img src={headerimage} alt="" /></div>
              <div className="upload-btn"><Button primary type="button" id="upload_widget" onClick={fileselectedhandler}>Upload a picture</Button></div>
            </div>
            <div className="form-group">
              <TextFieldGroup placeholder="Headline goes here" name="headline" value={headline} onChange={onChange} />
              <ReactQuill placeholder="Create a post" value={text} onChange={handleChange} />
              <TextFieldGroup placeholder="* Tags" name="tags" value={tags} onChange={onChange} />
            </div>
            <Button primary type="submit">Submit</Button>
            <Button primary to={`/post/${matchUrl}`} className="mx-4">Back to Post</Button>
          </form>
        </div>
      </Panel>
    );
  }

  const filename = imageInfo && imageInfo.original_filename
    ? `${imageInfo.original_filename}${imageInfo.format ? `.${imageInfo.format}` : ""}`
    : null;
  const details = imageInfo ? [
    typeof imageInfo.bytes === "number" ? `${(imageInfo.bytes / 1024 / 1024).toFixed(2)} MB` : null,
    imageInfo.width && imageInfo.height ? `${imageInfo.width} x ${imageInfo.height}` : null,
  ].filter(Boolean).join(" | ") : "";

  return (
    <Panel className="create-post">
      {/* Header and creation modes stay inside the dashboard's existing shell. */}
      <header className="create-post__header">
        <div>
          <h2 className="heading-2 create-post__title">{title}</h2>
          <p>Share your thoughts</p>
        </div>
        <nav className="create-post__modes" aria-label="Creation modes">
          <Button type="button" className="create-post__mode is-active" aria-current="page"><img src={postIcon} alt="" />Post</Button>
          <Button to="/addsneaker" className="create-post__mode"><img src={sneakerIcon} alt="" />Sneaker</Button>
          <Button to="/createarticle" className="create-post__mode"><img src={articleIcon} alt="" />Article</Button>
        </nav>
      </header>

      <form onSubmit={onSubmit}>
        {/* An empty selection offers upload; an existing image can be replaced or removed. */}
        <section className="create-post__image" aria-labelledby="create-post-image-label">
          <span id="create-post-image-label" className="create-post__label">Main Image</span>
          <div className={`create-post__preview${headerimage ? " has-image" : ""}`}>
            {headerimage ? <img src={headerimage} alt="Selected post image" /> : (
              <Button primary type="button" id="upload_widget" onClick={fileselectedhandler}>Upload an image</Button>
            )}
          </div>
          {headerimage && (
            <div className="create-post__image-strip">
              <div className="create-post__image-info">
                {filename && <strong>{filename}</strong>}
                {details && <span>{details}</span>}
              </div>
              <div className="create-post__image-actions">
                <Button type="button" className="create-post__replace" onClick={fileselectedhandler}>Replace</Button>
                <Button type="button" className="create-post__remove" onClick={onRemoveImage}>Remove</Button>
              </div>
            </div>
          )}
          <p className="create-post__help">Full-width image shown at the top of the published post.</p>
          {uploadError && <p className="create-post__error" role="alert">{uploadError}</p>}
        </section>

        {/* headline and tags retain their existing API names and comma-separated format. */}
        <div className="create-post__field create-post__headline">
          <label className="create-post__label" htmlFor="create-post-headline">Title</label>
          <TextFieldGroup id="create-post-headline" name="headline" placeholder="Your title" value={headline} onChange={onChange} aria-invalid={Boolean(errors.headline)} aria-describedby={errors.headline ? "create-post-headline-error" : undefined} />
          {errors.headline && <p id="create-post-headline-error" className="create-post__error" role="alert">{errors.headline}</p>}
        </div>

        <div className="create-post__fields">
          <div className="create-post__field create-post__body">
            <span id="create-post-body-label" className="create-post__label">Body</span>
            <ReactQuill ref={editorRef} placeholder="Start writing..." value={text} onChange={handleChange} />
            {errors.text && <p id="create-post-body-error" className="create-post__error" role="alert">{errors.text}</p>}
          </div>
          <div className="create-post__field">
            <label className="create-post__label" htmlFor="create-post-tags">Tags</label>
            <TextFieldGroup id="create-post-tags" name="tags" placeholder="Nike, New Balance, Jordans" value={tags} onChange={onChange} aria-invalid={Boolean(errors.tags)} aria-describedby={errors.tags ? "create-post-tags-help create-post-tags-error" : "create-post-tags-help"} />
            <p id="create-post-tags-help" className="create-post__help">Separate tags with commas. Tags connect this post to related content across the site.</p>
            {errors.tags && <p id="create-post-tags-error" className="create-post__error" role="alert">{errors.tags}</p>}
          </div>
        </div>

        {/* Draft and preview are unavailable until their workflows exist. */}
        <footer className="create-post__footer">
          <Button type="button" className="create-post__cancel" onClick={onCancel}>Cancel</Button>
          <Button type="button" className="create-post__draft" disabled title="Drafts are not available">Save Draft</Button>
          <Button type="button" primaryDarker disabled title="Preview is not available">Preview</Button>
          <Button type="submit" primary>Publish Post</Button>
        </footer>
      </form>
    </Panel>
  );
};
