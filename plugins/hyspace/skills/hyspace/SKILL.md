---
name: hyspace
description: Create a new Hyspace design canvas for the user, published as their own private Claude artifact, and build prototypes into Hyspace canvases. Use when the user asks for a Hyspace canvas, a design canvas or design file in Claude, or to set up Hyspace.
---

# Hyspace

Hyspace is a design editor (frames, auto layout, components, the pen tool, Figma import, live code layers) that runs as a Claude artifact. Each canvas is its own artifact: a small page, the editor's files, and the canvas saved in that artifact's database.

The editor's files live in the **Hyspace Editor** artifact:

`https://claude.ai/artifact/8oZMDwS2SFCpvM2LPjpHmB`

A new canvas is a new artifact that copies those files server side (nothing is downloaded) and carries the page below. This works anywhere the Artifact tool can publish: regular Claude chats, Cowork and Claude Code.

## Create a canvas

This needs the Artifact tool. If it isn't available, tell the user that creating a Hyspace canvas needs artifacts turned on in Claude, and stop.

1. **List the editor's files.** Artifact tool, `action: "list"`, `scope: "files"`, `url` set to the Hyspace Editor artifact above. Keep every path except `index.html`. Don't read the files: they're the built editor, about 60 of them.

2. **Write the page.** Save this exactly as `index.html` (in the scratchpad when there is one). If the user named the canvas, put that name in `<title>` (escape `&` and `<`); otherwise keep "Hyspace".

   ```html
   <title>Hyspace</title>
   <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&display=swap">
   <link rel="stylesheet" href="./editor.css">
   <style>html, body { height: 100%; margin: 0; } body { background: #ECEBE6; } @media (prefers-color-scheme: dark) { body { background: #1A1815; } }</style>
   <div id="app"><p style="font: 13px/1.4 'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif; color: #8A857C; text-align: center; margin-top: 40vh;">Loading Hyspace…</p></div>
   <script>self.HYSPACE_EDITION = ""</script>
   <script type="module" src="./editor.js"></script>
   ```

   This page is the Hyspace editor's fixed shell. Publish it as given: don't restyle it or load the artifact design skill for it.

3. **Publish it as a new artifact** (don't pass `url`):
   - `file_path`: the `index.html` from step 2
   - `files`: a map with one entry per path from step 1, each
     `"<path>": {"artifact": "https://claude.ai/artifact/8oZMDwS2SFCpvM2LPjpHmB", "path": "<path>"}`
   - `icon`: `canvas`
   - `description`: `A Hyspace design canvas.`
   - `capabilities`: exactly
     `{"artifact": {}, "assets": {}, "comments": {"customAnchors": true}, "db": {}, "room": {}, "user": {}}`

   If the publish says a file can't be copied because the Hyspace Editor artifact can't be opened, tell the user it isn't reachable from their account right now and to try again later or see hyspace.com. Don't build the editor any other way.

4. **Give the user the link.** Tell them:
   - the canvas opens with a starter frame, and saves as they work;
   - it's private until they share it from its Share menu, and people they share with can edit and comment with them in real time;
   - they can ask Claude to build working prototypes into it.

## Build in an existing canvas

A Hyspace canvas is an artifact with `AGENTS.md` published beside its page. Before changing a canvas's layers or adding a prototype to a code layer, read that artifact's `AGENTS.md` (Artifact tool, `action: "read"`, `path: "AGENTS.md"`) and follow it. It describes how layers are stored in the artifact's database and how to publish a prototype page into a code layer.

## Update a canvas to the latest editor

Only when the user asks. List the Hyspace Editor's files as in step 1, read the user's canvas to get its current page, and publish that page back with `url` set to their canvas, the same `files` map as step 3 and no `capabilities` (they're kept). The canvas itself is stored in the artifact's database, so it isn't affected, and its title stays as it was.
