export const PROJECTS_DATA = [
  {
    id: 'hill-calories-ai',
    title: 'Hill Calories AI',
    badge: 'Featured AI App',
    subtitle: 'AI-powered visual nutrition analyzer and macro estimation workflow.',
    features: [
      'AI-powered nutrition analyzer.',
      'Meal identification from uploaded images.',
      'Calories, protein, carbohydrates and fats estimation.',
      'API and webhook integration.',
      'AI vision workflows.',
    ],
    techStack: ['React', 'Python', 'AI Vision', 'Webhooks', 'REST APIs'],
    // Add verified repository / live URLs when ready (never invent external links)
    githubUrl: null,
    liveUrl: null,
    // Optional: add { type: 'image' | 'video', src: '/images/...', alt: '...' }
    media: [],
    story: {
      badge: 'Story & Walkthrough',
      explanation:
        'Hill Calories AI streamlines daily nutrition logging by removing manual calorie lookups. Users upload a photo of their meal, and an automated AI vision workflow identifies individual food items, estimates portion sizes, and returns structured macronutrient breakdowns in seconds.',
      pipeline: [
        {
          step: '01',
          title: 'Image Capture & Upload',
          detail: 'Client UI validates and sends the meal photograph to the ingestion endpoint.',
        },
        {
          step: '02',
          title: 'Webhook & Vision Orchestration',
          detail: 'Webhook triggers the AI vision pipeline to segment and classify food items.',
        },
        {
          step: '03',
          title: 'Macro Calculation',
          detail: 'Estimates calories, protein, carbohydrates, and fats in normalized JSON.',
        },
        {
          step: '04',
          title: 'Structured Nutrition Card',
          detail: 'Returns actionable breakdown and portion notes back to the user dashboard.',
        },
      ],
      capabilities: [
        'Multi-item dish recognition from real-world meal photos.',
        'Automated calorie, protein, carbohydrate, and fat breakdown.',
        'Decoupled webhook and REST API architecture for fast responses.',
        'Graceful fallback handling for ambiguous or low-light meal images.',
      ],
      learned:
        'Learned how to structure deterministic JSON outputs from multimodal vision models and design asynchronous webhook pipelines that keep UI feedback snappy and reliable.',
      hashtags: [
        '#HillCaloriesAI',
        '#AIVision',
        '#NutritionTech',
        '#Webhooks',
        '#FullStackAI',
      ],
    },
  },
  {
    id: 'n8n-whatsapp-agent',
    title: 'n8n AI WhatsApp Agent',
    badge: 'Featured AI App',
    subtitle: 'Conversational WhatsApp productivity assistant backed by Google Sheets & persistent memory.',
    features: [
      'AI WhatsApp assistant.',
      'Natural language task management.',
      'Google Sheets integration.',
      'Timestamp handling.',
      'Persistent memory.',
      'Task creation, retrieval and updates.',
    ],
    techStack: ['n8n', 'WhatsApp API', 'LLMs', 'Google Sheets', 'Persistent Memory'],
    githubUrl: null,
    liveUrl: null,
    media: [],
    story: {
      badge: 'Story & Walkthrough',
      explanation:
        'Designed to turn everyday WhatsApp chats into an intelligent productivity command center, this n8n-powered agent interprets free-form natural language messages to create, query, and update tasks stored cleanly in Google Sheets while preserving multi-turn conversational context.',
      pipeline: [
        {
          step: '01',
          title: 'WhatsApp Webhook Trigger',
          detail: 'Captures incoming user messages and sender metadata inside n8n.',
        },
        {
          step: '02',
          title: 'Memory & Intent Resolution',
          detail: 'Loads conversation history and classifies create, read, or update intents.',
        },
        {
          step: '03',
          title: 'Timestamp Normalization',
          detail: 'Parses relative dates and deadlines into standardized ISO timestamps.',
        },
        {
          step: '04',
          title: 'Google Sheets Sync & Reply',
          detail: 'Executes row operations in Google Sheets and sends a concise WhatsApp confirmation.',
        },
      ],
      capabilities: [
        'Understands conversational task commands without rigid slash syntax.',
        'Maintains session memory across follow-up edits and clarifications.',
        'Accurate relative-time and deadline timestamp normalization.',
        'Real-time bidirectional sync with Google Sheets as a lightweight datastore.',
      ],
      learned:
        'Mastered orchestrating stateful n8n agent workflows, normalizing natural-language timestamps reliably, and designing idempotent Google Sheets CRUD tool nodes.',
      hashtags: [
        '#n8n',
        '#AgenticAI',
        '#WhatsAppBot',
        '#GoogleSheets',
        '#WorkflowAutomation',
      ],
    },
  },
  {
    id: 'incredible-india',
    title: 'Incredible India',
    badge: 'Featured AI App',
    subtitle: 'Smart AI travel planner with conversational guidance, safety monitoring, and SOS email alerts.',
    features: [
      'AI trip planner.',
      'Safety monitoring.',
      'SOS email alerts.',
      'Travel chatbot.',
      'Destination recommendations.',
    ],
    techStack: ['React', 'Node.js', 'AI Chatbot', 'SOS Alerts', 'REST APIs'],
    githubUrl: null,
    liveUrl: null,
    media: [],
    story: {
      badge: 'Story & Walkthrough',
      explanation:
        'Incredible India pairs personalized itinerary generation with traveler safety features. Travelers can chat with an AI guide to discover curated regional destinations, build day-by-day plans, and trigger instant SOS email alerts with location context when emergency assistance is needed.',
      pipeline: [
        {
          step: '01',
          title: 'Preference & Context Intake',
          detail: 'Collects travel duration, budget, region, and interest preferences.',
        },
        {
          step: '02',
          title: 'AI Itinerary & Chat Engine',
          detail: 'Generates tailored destination recommendations and answers real-time travel queries.',
        },
        {
          step: '03',
          title: 'Safety Monitoring Layer',
          detail: 'Tracks active check-in status and surfaces regional safety advisories.',
        },
        {
          step: '04',
          title: 'Instant SOS Email Dispatch',
          detail: 'Sends automated emergency email notifications to trusted contacts on trigger.',
        },
      ],
      capabilities: [
        'Context-aware destination discovery across Indian heritage and nature routes.',
        'Interactive conversational travel chatbot for itinerary adjustments.',
        'Dedicated traveler safety monitoring with rapid SOS email alerting.',
        'Clean responsive interface designed for on-the-go mobile use.',
      ],
      learned:
        'Gained hands-on experience combining conversational AI recommendations with time-critical transactional email alert pipelines and mobile-first UX.',
      hashtags: [
        '#IncredibleIndia',
        '#TravelAI',
        '#SafetyTech',
        '#Chatbot',
        '#FullStack',
      ],
    },
  },
  {
    id: 'privacy-proxy',
    title: 'PrivacyProxy',
    badge: 'Featured AI App',
    subtitle: 'Zero-trust privacy gateway that detects and redacts PII before prompts reach external LLMs.',
    features: [
      'PII detection and redaction before external LLM API calls.',
      'Automated masking of emails, phone numbers, keys, and personal identifiers.',
      'Reversible placeholder mapping for seamless response restoration.',
      'Drop-in middleware architecture for LLM-powered applications.',
    ],
    techStack: ['Python', 'LLM Security', 'PII Redaction', 'NLP', 'Proxy API'],
    githubUrl: null,
    liveUrl: null,
    media: [],
    story: {
      badge: 'Story & Walkthrough',
      explanation:
        'PrivacyProxy acts as an intelligent security layer between user applications and third-party LLM providers. Before any prompt leaves the local trust boundary, it scans for personally identifiable information (PII) and secrets, substitutes deterministic placeholders, and safely restores context when the response returns.',
      pipeline: [
        {
          step: '01',
          title: 'Prompt Interception',
          detail: 'Incoming user prompt is routed through the PrivacyProxy gateway instead of directly to the LLM.',
        },
        {
          step: '02',
          title: 'PII Detection & Classification',
          detail: 'Combines pattern matchers and entity recognition to flag names, emails, phones, and tokens.',
        },
        {
          step: '03',
          title: 'Deterministic Redaction',
          detail: 'Replaces sensitive spans with typed tokens while storing an ephemeral local map.',
        },
        {
          step: '04',
          title: 'Safe LLM Forward & Re-hydration',
          detail: 'Forwards sanitized text to the external LLM API and optionally restores local context.',
        },
      ],
      capabilities: [
        'Prevents accidental leakage of sensitive user PII to external model APIs.',
        'Preserves semantic prompt structure so LLM answer quality remains high.',
        'Modular redaction rules extensible for domain-specific compliance needs.',
        'Low-overhead proxy inspection pipeline with clear auditability.',
      ],
      learned:
        'Deepened my understanding of LLM data-privacy risks, balancing recall vs. false positives in PII detection, and building transparent security middleware.',
      hashtags: [
        '#PrivacyProxy',
        '#CyberSecurity',
        '#LLMSecurity',
        '#PIIRedaction',
        '#ResponsibleAI',
      ],
    },
  },
];
