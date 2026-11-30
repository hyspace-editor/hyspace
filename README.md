# Hyspace for Claude

Hyspace is a precision design editor that lives inside Claude: frames, auto layout, components, the pen tool and Figma import, on a canvas Claude can build working prototypes on. Each canvas is your own private Claude artifact; share its link to design together.

Try it in your browser first at [hyspace.com](https://hyspace.com).

## Install

**Claude (desktop app or claude.ai):** open **Plugins** in the sidebar, choose **Add → Add marketplace**, and enter `hyspace-editor/hyspace`. Hyspace turns on as soon as it’s added. Then start a new chat.

**Claude Code:**

```
/plugin marketplace add hyspace-editor/hyspace
/plugin install hyspace@hyspace
```

If you can't add a marketplace, upload [hyspace-skill.zip](https://github.com/hyspace-editor/hyspace/raw/main/hyspace-skill.zip) under Plugins → Add → Upload plugin instead.

Then ask Claude: **"Create a Hyspace canvas."** Claude publishes a new private artifact for you, with the editor's files copied from the [Hyspace Editor](https://claude.ai/artifact/8oZMDwS2SFCpvM2LPjpHmB) artifact. Artifacts need to be turned on in Claude.

## What's in here

- `.claude-plugin/marketplace.json`: the marketplace
- `plugins/hyspace/`: the plugin
  - `skills/hyspace/SKILL.md`: how Claude creates and works with Hyspace canvases
- `hyspace-skill.zip`: the same skill, packaged for uploading to Claude

Hyspace's canvas is built on [OpenPencil](https://openpencil.dev) (MIT). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
