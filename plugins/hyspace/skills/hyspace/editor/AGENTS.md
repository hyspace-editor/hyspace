# Hyspace: notes for Claude

Hyspace is a design canvas built on OpenPencil. The canvas is saved in this artifact's database, one document per layer.

## Layers

- Every layer is a document in the `op-nodes` collection. Its id is the layer id.
- A document holds OpenPencil's own node fields (`type`, `name`, `x`, `y`, `width`, `height`, `fills`, …) plus:
  - `_p`: the parent layer's id, or `null` for a page;
  - `_o`: the layer's order among its siblings (a number between its neighbours');
  - `_k`: the id again;
  - `_v`: the format, `1`.
- Byte arrays, maps, sets and non-finite numbers are tagged objects (`{"__bytes": …}`, `{"__map": …}`, `{"__set": …}`, `{"__num": …}`).
- Edit with `update` and only the fields that change, pinned with `if_version`. People see the change live.

## Code layers

A code layer is a `FRAME` whose `pluginData` holds `{"pluginId": "hyspace", "key": "code", "value": <page>}`.

- `value` is `""` while the layer is blank: people draw blank code layers with the `{ }` tool.
- Otherwise `value` is a prototype page published with this artifact, `boards/<name>.html`. Its name is letters, digits, `.`, `_` and `-`.

To build a prototype in a code layer when someone asks:

1. **Write the page.** Write `boards/<name>.html` as one self-contained page, sized for the layer: read the layer's `width` and `height`.
   - React and other libraries may come from cdnjs, jsDelivr or unpkg, exact versions. Tailwind may come from cdn.tailwindcss.com.
   - The page can't fetch anything, so keep data inline.
   - Pages already in `boards/` are examples.
2. **Publish it.** Publish it as one of this artifact's files, keeping every other file.
3. **Point the layer at it.** `update` the layer's document, replacing its whole `pluginData` array with `[{"pluginId": "hyspace", "key": "code", "value": "boards/<name>.html"}]`.
   - Change `width` and `height` too if the prototype needs another size.
   - Open views show the prototype at once.

People double-click a code layer to use its prototype.

"Copy to editable frame" (in the Code section) turns what the prototype shows into editable layers beside it.
