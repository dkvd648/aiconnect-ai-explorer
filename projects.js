// The projects this page shows, and the three read-only tools the AI Connect chat calls in the page.
// The tools follow the ToolSource shape of AI Connect: listTools() returns the tool definitions, and
// callTool(name, args) returns the result as a string for the model to read.
// https://github.com/tensorpass/aiconnect#web-components-quickstart-for-sites-without-react

export const PROJECTS = [
  {
    id: 'canary',
    name: 'AreaProbe / Canary (SpeakCanary)',
    aliases: ['canary', 'speakcanary', 'areaprobe', 'canaryos'],
    tagline: 'Ask your cameras what happened, by chat or phone call.',
    url: 'https://www.speakcanary.com/',
    organization: 'AreaProbe Inc.',
    summary:
      'SpeakCanary is a multimodal video-intelligence platform that watches a property through the cameras it already has. '
      + 'It processes 8 to 12 concurrent camera streams, detects motion, people, custom objects and faces in near real time, '
      + 'and raises alerts in about 2 to 3 seconds. Its multimodal RAG indexes more than 10,000 video frames and images, '
      + 'with retrieval in under 1 second. Canary also has a telephony voice AI agent, so users can talk to Canary on voice '
      + 'calls and message it by SMS offline, without an internet connection.',
    highlights: [
      'Multimodal video intelligence over 8 to 12 concurrent camera streams, with alerts in about 2 to 3 seconds.',
      'Computer-vision pipeline: OpenCV motion detection, YOLOv12n for person detection, YOLOE for custom objects, InsightFace for faces.',
      'Multimodal RAG over 10K+ frames and images with retrieval under 1 second, deployed on AWS EC2/ECS and edge workers.',
      'Telephony voice agent: Deepgram Nova-3 for speech-to-text, Groq GPT-OSS-120B as the LLM, Cartesia AI for text-to-speech, and WebSockets for real-time calls.',
      'Users can talk (voice calls) and message (SMS) Canary offline, without internet.',
      'Chat models: Anthropic Claude Sonnet 5.6 and Claude Haiku 5.5.',
      'Shipped on web, iOS, Android, Samsung Tizen and LG webOS TV.',
    ],
    stack: [
      'Python', 'FastAPI', 'LangGraph', 'AWS Bedrock', 'Amazon Nova', 'Pinecone', 'LLaMA 4 Scout', 'OpenCV', 'YOLOv12n',
      'YOLOE', 'InsightFace', 'Deepgram Nova-3', 'Groq GPT-OSS-120B', 'Cartesia AI', 'WebSockets', 'Telephony (voice and SMS)',
      'Anthropic Claude Sonnet 5.6', 'Anthropic Claude Haiku 5.5', 'AWS EC2/ECS', 'React', 'iOS', 'Android', 'Smart TV',
    ],
    links: [{ label: 'speakcanary.com', url: 'https://www.speakcanary.com/' }],
  },
  {
    id: 'ribbon-ai',
    name: 'Ribbon AI',
    aliases: ['ribbon ai', 'ribbonai', 'ribbon demographics', 'ribbon'],
    tagline: 'AI services for real-estate analytics.',
    url: 'https://das.ribbondata.com/',
    organization: 'AreaProbe Inc. / Ribbon Demographics',
    summary:
      'Ribbon AI is an AI real-estate analytics platform. Dhanush built Ribbon AI services alongside SpeakCanary and the '
      + 'other AreaProbe products.',
    highlights: [
      'AI real-estate analytics platform.',
      'Ribbon AI services built alongside SpeakCanary and other AreaProbe products.',
    ],
    stack: ['AI services', 'Real-estate analytics'],
    links: [{ label: 'das.ribbondata.com', url: 'https://das.ribbondata.com/' }],
  },
  {
    id: 'ribbon-images',
    name: 'Ribbon Images',
    aliases: ['ribbon images', 'ribbonimages'],
    tagline: 'An iOS app that matches photographers and analysts with real estate professionals.',
    url: 'https://www.ribbonimages.com/',
    organization: 'AreaProbe Inc. / Ribbon',
    summary:
      'Ribbon Images is an iOS app that matches photographers and analysts with real estate professionals. Dhanush built it '
      + 'alongside SpeakCanary and the Ribbon AI services.',
    highlights: [
      'iOS app matching photographers and analysts with real estate professionals.',
    ],
    stack: ['iOS', 'Mobile'],
    links: [
      { label: 'ribbonimages.com', url: 'https://www.ribbonimages.com/' },
      { label: 'App Store', url: 'https://apps.apple.com/us/app/ribbon-images/id6763367166' },
    ],
  },
  {
    id: 'xdial',
    name: 'xDial AI',
    aliases: ['xdial', 'xdial ai', 'x dial'],
    tagline: 'Skip the phone tree. AI that dials, navigates IVR menus and connects you to a live agent.',
    url: 'https://xdialai.ai/',
    organization: 'xDial AI',
    summary:
      'xDial AI dials a company, listens to its phone menu, presses the right options and connects the caller to a live '
      + 'agent, while mapping the IVR for next time. Dhanush builds its healthcare voice and IVR infrastructure and the AWS '
      + 'infrastructure for secure speech and call processing.',
    highlights: [
      'Instant IVR skip: maps phone menus, auto-presses DTMF options and routes the call to the right department.',
      'AI call assistant with real-time transcription, and a Hold-for-Me concierge that pings the caller when a live agent joins.',
      'Healthcare voice/IVR infrastructure in C, WebSockets, WebAssembly, NVIDIA Parakeet / Nemotron, Twilio, Medplum and PostgreSQL.',
      'AWS infrastructure with EC2 GPU workers, S3, KMS, SSM, private networking and Terraform.',
    ],
    stack: ['C', 'WebSockets', 'WebAssembly', 'NVIDIA Parakeet', 'NVIDIA Nemotron', 'Twilio', 'Medplum', 'PostgreSQL', 'AWS EC2 GPU', 'S3', 'KMS', 'Terraform', 'IVR', 'Voice AI'],
    links: [{ label: 'xdialai.ai', url: 'https://xdialai.ai/' }],
  },
];

const normalize = (value) => String(value ?? '').toLowerCase().replace(/[^a-z0-9.+#]+/g, ' ').trim();

export function findProject(value) {
  const query = normalize(value);
  if (!query) return null;
  return PROJECTS.find((p) => p.id === query || normalize(p.id) === query || normalize(p.name) === query
    || p.aliases.some((a) => normalize(a) === query))
    ?? PROJECTS.find((p) => normalize(p.name).includes(query) || p.aliases.some((a) => normalize(a).includes(query) || query.includes(normalize(a))))
    ?? null;
}

const brief = (p) => ({ id: p.id, name: p.name, tagline: p.tagline, url: p.url, stack: p.stack });

export function listProjects() {
  return PROJECTS.map(brief);
}

export function getProjectDetails(args) {
  const wanted = args.project ?? args.id ?? args.name;
  const project = findProject(wanted);
  if (!project) {
    return { error: 'No project matches ' + JSON.stringify(wanted ?? null) + '. Use one of: ' + PROJECTS.map((p) => p.id).join(', ') + '.' };
  }
  const { aliases, ...details } = project;
  return details;
}

export function searchByTechStack(args) {
  const raw = args.technology ?? args.query ?? args.tech;
  const query = normalize(raw);
  if (!query) {
    return { error: 'technology must be a word or phrase, such as "WebSockets" or "voice".' };
  }
  const words = query.split(' ').filter(Boolean);
  const matches = PROJECTS.filter((p) => {
    const haystack = normalize([p.name, p.tagline, p.summary, ...p.highlights, ...p.stack].join(' '));
    return haystack.includes(query) || words.every((w) => haystack.includes(w));
  });
  return { technology: String(raw), count: matches.length, projects: matches.map(brief) };
}

export const TOOL_DEFINITIONS = [
  {
    name: 'list_projects',
    description: "List Dhanush Dabbiru's AI engineering projects on this page, with a one-line tagline, link and tech stack for each.",
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'get_project_details',
    description: 'Get the full details of one project: summary, highlights, tech stack and links.',
    inputSchema: {
      type: 'object',
      properties: {
        project: {
          type: 'string',
          enum: PROJECTS.map((p) => p.id),
          description: 'The project id: canary, ribbon-ai, ribbon-images or xdial.',
        },
      },
      required: ['project'],
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'search_by_tech_stack',
    description: 'Find the projects that use a technology, model or topic, such as "WebSockets", "Deepgram", "iOS" or "voice".',
    inputSchema: {
      type: 'object',
      properties: {
        technology: { type: 'string', description: 'A technology, model, platform or topic to search for.' },
      },
      required: ['technology'],
    },
    annotations: { readOnlyHint: true },
  },
];

export const projectTools = {
  async listTools() {
    return TOOL_DEFINITIONS;
  },
  async callTool(name, args = {}) {
    if (name === 'list_projects') return JSON.stringify(listProjects());
    if (name === 'get_project_details') return JSON.stringify(getProjectDetails(args ?? {}));
    if (name === 'search_by_tech_stack') return JSON.stringify(searchByTechStack(args ?? {}));
    throw new Error('Unknown tool ' + name);
  },
};
