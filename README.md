# Hyspace for Claude

Hyspace is a precision design editor that lives inside Claude: frames, auto layout, components, the pen tool and Figma import, on a canvas Claude can build working prototypes on. Each canvas is your own private Claude artifact; share its link to design together.

Try it in your browser first at [hyspace.com](https://hyspace.com).

## Install (Claude Code)

```
/plugin marketplace add hyspace-editor/hyspace
/plugin install hyspace@hyspace
```

Then ask Claude: **"Create a Hyspace canvas."**

Creating a canvas needs Claude Code (the desktop app or the terminal) with artifacts.

## What's in here

- `.claude-plugin/marketplace.json`: the marketplace
- `plugins/hyspace/`: the plugin
  - `skills/hyspace/SKILL.md`: how Claude creates and works with Hyspace canvases
  - `skills/hyspace/editor/`: the built Hyspace editor, published as each new canvas

Hyspace's canvas is built on [OpenPencil](https://openpencil.dev) (MIT). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
