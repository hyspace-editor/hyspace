---
name: hyspace
description: Create a new Hyspace design canvas for the user, published as their own private Claude artifact, and build prototypes into Hyspace canvases. Use when the user asks for a Hyspace canvas, a design canvas or design file in Claude, or to set up Hyspace.
---

# Hyspace

Hyspace is a design editor (frames, auto layout, components, the pen tool, Figma import, live code layers) that runs as a Claude artifact. Each canvas is its own artifact: the editor's files, plus the canvas saved in that artifact's database. This skill publishes a fresh copy of the editor as a new artifact the user owns.

## Create a canvas

This needs the Artifact tool. If it isn't available in this session, tell the user that creating a Hyspace canvas needs Claude Code (the desktop app or the terminal) with artifacts, and stop.

1. **Copy the editor somewhere publishable.** Artifact sources must sit under the working directory or the scratchpad, and this plugin is installed elsewhere. Copy the bundled editor into the scratchpad:

   ```
   cp -R "${CLAUDE_PLUGIN_ROOT}/skills/hyspace/editor" "<scratchpad>/hyspace-canvas"
   ```

   If the user named the canvas, change the `<title>` in the copied `index.html` to that name (escape `&` and `<`). Otherwise leave it as "Hyspace".

2. **Publish it as a new artifact** with the Artifact tool:
   - `file_path`: `<scratchpad>/hyspace-canvas/index.html`
   - `root`: `<scratchpad>/hyspace-canvas`
   - `files`: every path listed in `${CLAUDE_PLUGIN_ROOT}/skills/hyspace/files.json`, each as `{ "path": "<path>" }`
   - `icon`: `canvas`
   - `capabilities`: exactly
     `{"artifact": {}, "assets": {}, "comments": {"customAnchors": true}, "db": {}, "room": {}, "user": {}}`
   - Don't pass `url`: this makes a new artifact.

   These files are the Hyspace editor, published unchanged. There's no need to read them or to load the artifact design skill for this page.

3. **Give the user the link.** Tell them:
   - the canvas opens with a starter frame, and saves as they work;
   - it's private until they share it from its Share menu, and people they share with can edit and comment with them in real time;
   - they can ask Claude to build working prototypes into it.

## Build in an existing canvas

A Hyspace canvas is an artifact with `AGENTS.md` published beside its page. Before changing a canvas's layers or adding a prototype to a code layer, read that artifact's `AGENTS.md` (Artifact tool, `action: "read"`, `path: "AGENTS.md"`) and follow it. It describes how layers are stored in the artifact's database and how to publish a prototype page into a code layer.

## Update a canvas to this version of the editor

Only when the user asks. Copy the editor as in step 1, then publish it with `url` set to their canvas, the same `files` and no `capabilities` (they're kept). Their canvas is stored in the artifact's database, so it isn't affected. Keep the canvas's existing title: copy its `<title>` from a read of the artifact into the copied `index.html` first.
