import React from "react";
import ReactDOM from "react-dom";
import { act, Simulate } from "react-dom/test-utils";
import { MemoryRouter } from "react-router-dom";
import axios from "axios";
import { AddSneaker } from "./Add_Sneaker";
import { Form } from "../components/Form";
import { addSneaker } from "actions/sneakerActions";

jest.mock("axios");
jest.mock("hooks/useDocumentTitle", () => ({ useDocumentTitle: () => {} }));
jest.mock("react-quill", () => {
  const React = require("react");
  return React.forwardRef(({ value, onChange }, ref) => {
    const input = React.useRef();
    React.useImperativeHandle(ref, () => ({ getEditor: () => ({ root: input.current }) }));
    return <textarea ref={input} value={value} onChange={(event) => onChange(event.target.value)} />;
  });
});

describe("dashboard sneaker creation", () => {
  let root;
  let callbacks;

  beforeEach(() => {
    root = document.createElement("div");
    document.body.appendChild(root);
    callbacks = [];
    window.cloudinary = { openUploadWidget: jest.fn((settings, callback) => callbacks.push(callback)) };
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(root);
    root.remove();
    delete window.cloudinary;
  });

  it("keeps independent image slots and edits, then submits once with the existing payload", async () => {
    let finish;
    const create = jest.fn(() => new Promise((resolve) => { finish = resolve; }));
    const onCancel = jest.fn();
    act(() => { ReactDOM.render(<MemoryRouter><AddSneaker dashboard onCancel={onCancel} getCurrentProfile={() => {}} addSneaker={create} auth={{ user: { name: "Test" } }} profile={{ profile: { avatar: "avatar" } }} errors={{}} /></MemoryRouter>, root); });
    const click = (selector) => act(() => Simulate.click(root.querySelector(selector)));
    const change = (name, value) => act(() => Simulate.change(root.querySelector(`#create-sneaker-${name}`), { target: { name, value } }));
    click(".create-post__preview button");
    click('[aria-label="Add additional image 1"]');
    click('[aria-label="Add additional image 2"]');
    change("model", "Air Test");
    change("colorway", "Blue");
    change("year", "2024");
    change("tags", "Nike, Jordan");
    act(() => Simulate.change(root.querySelector("textarea"), { target: { value: "<p>Details</p>" } }));
    act(() => callbacks[2](null, { event: "success", info: { url: "gallery-two" } }));
    act(() => callbacks[0](null, { event: "success", info: { url: "main", original_filename: "photo", format: "jpg", width: 800, height: 400 } }));
    act(() => callbacks[1](null, { event: "success", info: { url: "gallery-one" } }));
    expect(root.querySelector(".create-post__image-info").textContent).toContain("photo.jpg");
    expect(root.querySelector("#create-sneaker-model").value).toBe("Air Test");
    click('[aria-label="Remove additional image 1"]');
    expect(root.querySelectorAll(".create-sneaker__slot img")).toHaveLength(1);
    click(".create-post__replace");
    act(() => callbacks[3](null, { event: "close" }));
    expect(root.querySelector(".create-post__preview img").getAttribute("src")).toBe("main");
    expect(create).not.toHaveBeenCalled();
    act(() => Simulate.submit(root.querySelector("form")));
    act(() => Simulate.submit(root.querySelector("form")));
    expect(create).toHaveBeenCalledTimes(1);
    expect(create).toHaveBeenCalledWith({ mainimage: "main", model: "Air Test", text: "<p>Details</p>", year: "2024", tags: "Nike, Jordan", colorway: "Blue", subimage_1: "", subimage_2: "gallery-two", subimage_3: "", subimage_4: "", name: "Test", avatar: "avatar" }, expect.any(Function));
    expect(root.querySelector('button[type="submit"]').disabled).toBe(true);
    await act(async () => { finish(null); });
    expect(root.querySelector("#create-sneaker-model").value).toBe("Air Test");
    click(".create-post__cancel");
    expect(onCancel).toHaveBeenCalled();
  });

  it("retains prefilled edit values and uses a link back to the sneaker", () => {
    act(() => { ReactDOM.render(<MemoryRouter><Form editPage title="Edit" matchUrl="123" model="Existing" colorway="Blue" year="2020" text="Details" tags="Nike" mainimage="" subimage_1="" subimage_2="" subimage_3="" subimage_4="" onChange={() => {}} handleChange={() => {}} /></MemoryRouter>, root); });
    expect(root.querySelector('input[name="model"]').value).toBe("Existing");
    expect(root.querySelector('a[href="/sneaker/123"]').textContent).toContain("Back to Sneaker");
    expect(root.querySelector('button[id="upload_widget"]').type).toBe("button");
  });
});

it("navigates to the created sneaker and returns errors without losing the form", async () => {
  const dispatch = jest.fn();
  const navigate = jest.fn();
  axios.post.mockResolvedValueOnce({ data: { _id: "123" } });
  await addSneaker({ model: "Test" }, navigate)(dispatch);
  expect(navigate).toHaveBeenCalledWith("/sneaker/123");
  axios.post.mockRejectedValueOnce({ response: { data: { model: "Invalid model" } } });
  expect(await addSneaker({}, navigate)(dispatch)).toBeNull();
  expect(dispatch).toHaveBeenCalledWith(expect.objectContaining({ payload: { model: "Invalid model" } }));
});