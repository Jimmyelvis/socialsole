# FullImageHeader Random Background Flash

## Symptom

The sneaker community hero briefly showed one or more different photos before settling on its background. `console.log("Setting random background image", randomImg)` appeared multiple times per refresh, and `console.count("header render")` could reach around 15.

## Cause

Before the fix, `FullImageHeader` selected a random image during every render:

```js
const randomImg = imgs[Math.floor(Math.random() * imgs.length)];
```

That value was an effect dependency. The effect cleared `bgImg`, selected the image, then called `setBgImg`. The state update rendered the component again, which rolled another random image. When the new roll differed, the effect ran again. This repeated until a roll happened to match the previous one. With three choices, each consecutive pair has a 1-in-3 chance of matching; the number of renders/logs varied rather than being fixed. Parent renders from Redux updates could trigger more rolls as well.

Clearing `bgImg` to an empty string also meant the image source was temporarily blank before the next selection was set.

## Fix Applied

`client/src/components/ui/headers/fullImageHeader/index.jsx` now chooses the image with a lazy `useState` initializer:

```jsx
const [bgImg] = useState(() =>
  randomBg && imgs.length ? imgs[Math.floor(Math.random() * imgs.length)] : image
);
```

The random choice is made on the component's initial mount. Subsequent renders reuse the same `bgImg`; there is no effect, no empty-source state update, and no new random choice. `imgs = []` also provides a safe default if the prop is omitted. The component comments explain the selection and overlay.

This change prevents the image from being reselected during ordinary re-renders. The browser still has to load the chosen image, so a slow network can delay its appearance; that is a loading delay, not a series of different image selections.

## Parent-Side Cleanup

`client/src/pages/Sneakers/views/AllSneakers/index.jsx` still has a separate `bgImg` state and an effect that stores a locally chosen `randomImg`, but that state is not passed to or rendered by `FullImageHeader`. It causes an unnecessary parent update, not the old child selection loop. The page also defines `imgs` inside the component, so a new array is created on each render.

For tidier and more stable inputs, move the image array to module scope and remove the unused parent `bgImg` state, its effect, and the local `randomImg` declaration. That cleanup is optional for the flash fix because the header's lazy initializer does not use later prop values.

## Behavior and Caveats

- With `randomBg` true and a non-empty `imgs` array, one array entry is chosen on mount.
- Otherwise, the `image` prop is used.
- Because state is initialized only on mount, changes to `image`, `imgs`, or `randomBg` while the same header instance remains mounted do not change its selected background. If a new selection is needed when a particular input changes, intentionally remount it with a suitable React `key`, or implement an effect keyed to stable inputs.
- Keep the array stable at module scope if it is static. Do not generate the random choice in the component body or include a freshly generated random value in an effect dependency list.
- `console.count` and the image-selection logs were temporary debugging aids and are not present in the current `FullImageHeader` implementation.

## Verification Notes

The current files were inspected and contain the lazy initializer. The earlier preview showed parent-side profiles/search work, but the lazy-initializer change itself was not separately browser- or production-build-verified during the comments-only update. To verify it, reload the sneakers page and confirm the hero photo remains the same while Redux data loads and search/filter controls cause parent renders. A render counter may still increase; the selected `bgImg` should not change.
