// Selected projects, in display order.
//
// Required: id, title, period, description
// Optional: shortTitle, context, featured, figure, award, links, and `details`,
//           a list of { label, items } rows. Every item is a short phrase.

export const projects = [
  {
    id: 'veriloom',
    title: 'Veriloom: Self-Evaluation Multi-Agent System',
    shortTitle: 'Veriloom',
    period: '2025 – 2026',
    featured: true,
    description:
      'A self-evaluation multi-agent system designed to verify AI-generated responses. Response generation and evaluation are handled by separate agents: the evaluator assesses each output and sends instructions and feedback back to the generator.',
    figure: {
      steps: [
        { title: 'Generator agent', note: 'gpt-oss-120B' },
        { title: 'Draft response', note: 'with tool-calling results' },
        { title: 'Evaluator agent', note: 'gemini-3.0-flash' },
        { title: 'Verified response', note: 'returned to the user' },
      ],
      // Draws a return path between two steps (zero-based positions).
      feedback: { from: 2, to: 0, label: 'Instructions and feedback for revision' },
      caption:
        'Generation and evaluation are separated, so no response is judged by the agent that wrote it.',
    },
    details: [
      {
        label: 'Evaluation',
        items: [
          'Tool-calling results',
          'Internet-based claim verification',
          'Response correctness',
          'Hallucination detection',
        ],
      },
      {
        label: 'Technology',
        items: ['Python', 'LangGraph', 'Agentic AI', 'LLM integration', 'Multi-agent evaluation'],
      },
      {
        label: 'Research relevance',
        items: [
          'Trustworthy AI',
          'LLM evaluation',
          'Hallucination detection',
          'Multi-agent verification',
          'Reliable agentic systems',
        ],
      },
    ],
    links: [
      {
        label: 'Repository (frontend)',
        url: 'https://github.com/junaidulhassan/Veriloom--AI-Agentic-Self-Evaluator',
      },
    ],
  },
  {
    id: 'webpilot',
    title: 'WebPilot: AI Chatbot Chrome Extension',
    shortTitle: 'WebPilot',
    context: 'Final-year project, NUML',
    period: '2024 – 2025',
    featured: true,
    award: 'First Place, NUML University Final-Year Project Competition, 2025',
    description:
      "A retrieval-augmented generation pipeline for interacting with web content. Slow and easily blocked web scraping was replaced with content extraction through Chrome's built-in extension APIs, and latency was analysed across the pipeline to reduce response time.",
    figure: {
      steps: [
        { title: 'Extract', note: 'Chrome extension APIs' },
        { title: 'Clean and chunk', note: 'page text' },
        { title: 'Embed and index', note: 'FAISS' },
        { title: 'Retrieve', note: 'relevant passages' },
        { title: 'Generate', note: 'LLM with memory' },
      ],
      caption: 'Answers are generated from passages retrieved from the page being read.',
    },
    details: [
      {
        label: 'Contributions',
        items: [
          'Content extraction and cleaning',
          'Text chunking',
          'Embeddings',
          'FAISS vector database',
          'Conversation memory',
          'LLM integration',
          'Backend development',
          'Chrome extension APIs',
        ],
      },
      {
        label: 'Research relevance',
        items: [
          'Retrieval-augmented generation',
          'Information retrieval',
          'Knowledge-grounded generation',
          'Conversational AI',
        ],
      },
    ],
    links: [
      {
        label: 'Repository',
        url: 'https://github.com/junaidulhassan/WEBPILOT-ChromeExtension',
      },
    ],
  },
  {
    id: 'tesla-forecast',
    title: 'Tesla Market Sentiment Analysis and Forecast',
    shortTitle: 'Tesla forecasting',
    period: '2024',
    description:
      'A walk-forward validated forecasting system for Tesla stock over horizons of 1 to 10 trading days, with calibrated prediction intervals and a news sentiment layer shown alongside the forecast.',
    details: [
      {
        label: 'Contributions',
        items: [
          'Online inverse-error ensemble weighting',
          'Conformal prediction intervals',
          'Monte Carlo risk simulation',
          'Value at Risk (VaR)',
          'Conditional Value at Risk (CVaR)',
          'Drawdown analysis',
        ],
      },
      {
        label: 'Findings',
        items: [
          'Nominal 80% intervals covered 82.7% of outcomes and 95% intervals covered 96.0%',
          'No model beat a random walk by a statistically significant margin',
        ],
      },
      {
        label: 'Technology',
        items: ['Python', 'XGBoost', 'LightGBM', 'PyTorch', 'Streamlit', 'Docker', 'GitHub Actions'],
      },
      {
        label: 'Engineering',
        items: ['Typed YAML configuration', 'CLI', '44 tests, including no-leakage checks'],
      },
      {
        label: 'Research relevance',
        items: [
          'Predictive uncertainty',
          'Conformal prediction',
          'Model evaluation',
          'Reliable forecasting',
        ],
      },
    ],
    links: [
      {
        label: 'Repository',
        url: 'https://github.com/junaidulhassan/Tesla_Market_Sentiment_analysis',
      },
    ],
  },
  {
    id: 'germany-renewables',
    title: 'Germany Renewable Power Forecasting Using CNN Regression',
    shortTitle: 'Renewable power forecasting',
    period: '2025',
    description:
      'CNN regression models that forecast hourly national solar and wind generation in Germany from gridded weather maps of the German Weather Service (DWD). An audit of the original notebook identified a time-zone misalignment and a leaky validation split, and the evaluation pipeline was rebuilt.',
    details: [
      {
        label: 'Contributions',
        items: [
          'Weather map processing',
          'CNN regression',
          'Blocked time-series validation',
          'Ridge and gradient boosting baselines',
          'Data pipeline development',
          'Model evaluation',
        ],
      },
      {
        label: 'Results',
        items: [
          'Solar R² 0.93',
          'Wind R² 0.85',
          "Both re-scored on the original models' saved 2024 forecasts after time-zone correction",
        ],
      },
      {
        label: 'Research relevance',
        items: ['Reliable machine learning', 'Evaluation methodology', 'Predictive modelling'],
      },
    ],
    links: [
      {
        label: 'Repository',
        url: 'https://github.com/junaidulhassan/Germany-Renewable-Power-Forecasting',
      },
    ],
  },
  {
    id: 'real-estate-agents',
    title: 'AI Agentic Real Estate Platform',
    shortTitle: 'Real estate agents',
    context: 'Fifsee Inc., US-based real estate technology platform',
    period: 'Jul 2025 – Aug 2025',
    description:
      'An agentic AI system, designed and deployed with role-specific behavior for buyers, sellers, tenants, landlords and travelers. It performed deep real estate market analysis in under one minute, with reported accuracy above 80%.',
    details: [
      {
        label: 'Capabilities',
        items: [
          'Real estate market analysis',
          'AI-powered property search',
          'Structured database integration',
          'Multi-role AI agents',
        ],
      },
      {
        label: 'Research relevance',
        items: ['Agentic AI', 'Real-world AI applications', 'Tool integration'],
      },
    ],
  },
  {
    id: 'industrial-iot',
    title: 'Industrial IoT Monitoring and Control Software',
    context: 'Softech Solutions',
    period: 'Aug 2025 – Oct 2026',
    description:
      'IoT project and control software that enables owners and engineers to monitor and control automation machines, with AI agents that watch the incoming data and alert the user when something unusual is detected.',
    details: [
      {
        label: 'Contributions',
        items: [
          'Industrial monitoring',
          'Metrics and alarms',
          'AI agents',
          'Continuous data monitoring',
          'Anomaly detection and automated notifications',
        ],
      },
      {
        label: 'Research relevance',
        items: [
          'AI for industrial systems',
          'Anomaly detection',
          'Intelligent monitoring',
          'Reliable automation',
        ],
      },
    ],
  },
  {
    id: 'voice-receptionist',
    title: 'AI Voice Receptionist',
    context: 'AlphaSquad',
    period: 'Mar 2025 – Jul 2025',
    description:
      'Contributed to an AI voice receptionist agent handling more than 200 calls per day, with a reported 60% reduction in staff workload.',
    details: [
      {
        label: 'Capabilities',
        items: [
          'Automated scheduling',
          'Question answering',
          'Call transfers',
          'Voice-based interaction',
        ],
      },
      {
        label: 'Research relevance',
        items: ['Conversational AI', 'Practical agentic applications'],
      },
    ],
  },
  {
    id: 'parkinsons',
    title: "Parkinson's Disease Detection Using Eye Movements",
    period: '2025',
    description:
      "A machine learning model that predicts Parkinson's disease from measures recorded across 18 eye-movement tasks, with a reported 60% reduction in manual analysis time. This is a research prototype and has not been clinically validated.",
    details: [
      {
        label: 'Research relevance',
        items: ['Machine learning applications in healthcare'],
      },
    ],
    links: [
      {
        label: 'Repository',
        url: 'https://github.com/junaidulhassan/Parkinson-s-diseases-category-prediction-from--eye-movement',
      },
    ],
  },
]
