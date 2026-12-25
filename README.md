# AI Engineering Project Explorer

A small static site built with [AI Connect](https://github.com/tensorpass/aiconnect), TensorPass's open source SDK. It shows Dhanush Dabbiru's AI engineering projects, and an AI Connect chat answers questions about them by calling three tools that run in the page. Each answer runs on the visitor's own ChatGPT, Claude, Gemini or OpenRouter account, through the AI Wallet extension or a sign in from the chat.

**Live demo:** https://dkvd648.github.io/aiconnect-ai-explorer/

## Projects on the page

| Project | What it is |
| --- | --- |
| [AreaProbe / Canary (SpeakCanary)](https://www.speakcanary.com/) | Multimodal video intelligence over 8 to 12 camera streams, plus a telephony voice agent (Deepgram Nova-3 STT, Groq GPT-OSS-120B, Cartesia AI TTS, WebSockets) that users can talk to and message offline. Chat models: Anthropic Claude Sonnet 5.6 and Claude Haiku 5.5. |
| [Ribbon AI](https://das.ribbondata.com/) | AI real-estate analytics platform. |
| [Ribbon Images](https://www.ribbonimages.com/) | iOS app that matches photographers and analysts with real estate professionals. |
| [xDial AI](https://xdialai.ai/) | AI that dials a company, navigates its phone menu and connects the caller to a live agent. |

The page also has a technology filter and quick filter chips, which use the same search as the chat's `search_by_tech_stack` tool.

## How AI Connect is wired up

The site is plain HTML, CSS and JavaScript with no build step, so it can be hosted on GitHub Pages.

1. One script tag loads the Web Components build of AI Connect from jsDelivr, pinned to release 0.1.27:

   ```html
   <script src="https://cdn.jsdelivr.net/npm/@tensorpass/aiconnect-elements@0.1.27/dist/aiconnect-elements.js" defer></script>
   ```

2. The chat is an `<aiconnect-chat>` element with `variant="inline"`. Its `system`, `suggestions`, `intro`, `placeholder` and `tool-labels` attributes set the instructions, the suggested questions and the labels shown while a tool runs.

3. GitHub Pages serves only static files, so the page has no MCP server. Instead it gives the chat its tools through the element's `tools` property, which takes any object with `listTools` and `callTool`, as the [Web Components quickstart](https://github.com/tensorpass/aiconnect#web-components-quickstart-for-sites-without-react) describes:

   ```js
   document.getElementById('project-chat').tools = projectTools;
   ```

   The property is set before the AI Connect script loads. The element takes the value over when the script defines it.

### The tools

All three tools only read the project data in [projects.js](projects.js), and each is marked `readOnlyHint: true`.

| Tool | Arguments | Returns |
| --- | --- | --- |
| `list_projects` | none | Every project with its tagline, link and tech stack. |
| `get_project_details` | `project`: `canary`, `ribbon-ai`, `ribbon-images` or `xdial` | Summary, highlights, tech stack and links for one project. |
| `search_by_tech_stack` | `technology`: a technology, model or topic | The projects that match, such as Canary and xDial AI for "WebSockets". |

`callTool` returns each result as a JSON string for the model to read. An unknown project or tool comes back as an error the model can read and correct.

### Site key

The page has no TensorPass site key yet, so AI Connect writes a warning to the console. Visitors who connect AI Wallet or sign in to their own AI account can still use the chat. A site key adds free answers for visitors without an account, and it can be added later as `data-site-key` on the script tag.

## Run it locally

Any static file server works:

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765. To check the tools without a browser:

```bash
node --input-type=module -e "import { projectTools } from './projects.js'; console.log(await projectTools.callTool('search_by_tech_stack', { technology: 'WebSockets' }));"
```

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page and the `<aiconnect-chat>` element. |
| `projects.js` | The project data and the three tools. |
| `app.js` | Draws the project cards, wires the filter and sets the chat's `tools` property. |
| `styles.css` | Styles, with a light and a dark theme. |
| `.github/workflows/pages.yml` | Deploys the site to GitHub Pages on every push to `main`. |

## Deploy

The workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages. In the repository settings, Pages must use **GitHub Actions** as its source.
