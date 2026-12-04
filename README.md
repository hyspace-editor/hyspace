# Hyspace for Claude

A free, precision design canvas for Claude. Frames, auto layout and pixel-sharp editing tools, on a canvas Claude can build on. Built on Claude artifacts for easy sharing and collaboration.

![A Hyspace canvas: a page design in frames and auto layout, with the layers list on the left and properties on the right](docs/screenshot.png)

Try it in your browser first at [hyspace.com](https://hyspace.com/demo/).

## What you can do

- **Design with precision:** frames, auto layout with spacing handles, components with variants and properties, rotation, pixel-sharp selection and the pen tool.
- **Use any Google Font:** search all of Google Fonts from the text panel.
- **Ask Claude for a working prototype:** it lands on the canvas as a live code layer you can click through, and one click turns it into editable layers (design-system components come through as component instances).
- **Design together:** share the canvas's link to edit at the same time, with live cursors and comments.

## Install

**Claude (desktop app or claude.ai):** open **Plugins** in the sidebar, choose **Add → Add marketplace**, and enter `hyspace-editor/hyspace`. Hyspace turns on as soon as it’s added. Then start a new chat.

**Claude Code:**

```
/plugin marketplace add hyspace-editor/hyspace
/plugin install hyspace@hyspace
```

If you can't add a marketplace, upload [hyspace-skill.zip](https://github.com/hyspace-editor/hyspace/raw/main/hyspace-skill.zip) under Plugins → Add → Upload plugin instead.

Then ask Claude: **"Create a Hyspace canvas."** Claude publishes a new canvas as a private artifact in your account. Artifacts need to be turned on in Claude.

## Privacy

The short version is below; the full [Privacy policy](PRIVACY.md) has the details.

- **Your canvases stay in your Claude account.** Each canvas is your own artifact, and its layers, images and comments are saved with it. Hyspace has no servers of its own and collects nothing.
- **Sharing is up to you.** A canvas is private until you share it from its Share menu.
- **Fonts come from Google Fonts.** The canvas loads its interface font, and any Google Font your text uses, from Google Fonts, so Google sees those requests as it would for any website that uses Google Fonts.
- **The editor ships inside the plugin.** Claude publishes it from the plugin's own files when it creates a canvas. Nothing is downloaded, and the canvas never loads code from anywhere else.

## Third-party software

Canvases include React 18.3.1 (MIT) for the prototypes Claude builds into code layers. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

## Licence

Hyspace is licensed under the GNU Affero General Public License v3.0 or later (AGPL-3.0-or-later); see [LICENSE](LICENSE). The third-party software and fonts it includes keep their own licences.

---

<sub>**Repository contents:** `.claude-plugin/marketplace.json` (the marketplace), `plugins/hyspace/skills/hyspace/SKILL.md` (how Claude creates and works with Hyspace canvases), `plugins/hyspace/skills/hyspace/editor/` (the editor and the files published with each canvas), `hyspace-skill.zip` (the same skill, packaged for uploading to Claude), `docs/` (images for this page), `LICENSE`, `PRIVACY.md`.</sub>
