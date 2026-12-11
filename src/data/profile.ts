// Everything personal lives here: edit this file to update the site.

export const profile = {
  name: 'Jalil Jabbarli',
  tagline: 'Software & AI engineer',
  current: 'MEng Computer Science @ Cornell Tech',
  email: 'jalil.jabbarli32@gmail.com',
  github: 'https://github.com/Jalil-g',
  linkedin: 'https://www.linkedin.com/in/jljalil/',
  resume: '/Jalil_Jabbarli_Resume.pdf',
}

export const mailto = `mailto:${profile.email}?subject=${encodeURIComponent("Let's work together")}`

export type Project = {
  title: string
  year: string
  summary: string
  highlights?: string[]
  tags: string[]
  image?: string
  /** Intrinsic pixel size of `image`, so the browser can reserve space before it loads. */
  imageSize?: { width: number; height: number }
  /** `cover` (default) crops to fill the frame; `contain` shows the whole image on the dark backdrop. */
  imageFit?: 'cover' | 'contain'
  /** CSS object-position for cropped images, e.g. 'top' or 'left top'. */
  imagePosition?: string
  link?: string
  nda?: boolean
  /** Shown first, across the full width of the grid. Use on one project. */
  featured?: boolean
  /** Architecture drawing shown instead of a screenshot (see src/ui/Diagrams.tsx). */
  diagram?: 'immune' | 'context'
  /** Accent used for the generated cover when there is no screenshot. */
  accent?: string
}

export const projects: Project[] = [
  {
    title: 'Immune Harness',
    year: '2026',
    summary:
      'A security layer for AI agents. It checks every tool call before it runs and blocks the risky ones. When a new attack is caught, it writes or rewrites a policy to cover the variant and tests it before it goes live.',
    highlights: [
      'Stops repeat threats 2.6× faster in testing',
      'FastAPI gateway combining policy checks with Jev risk scoring (30/30 live test cases)',
      'Led 4 engineers: 8 pull requests merged in 8 hours',
    ],
    tags: ['Python', 'FastAPI', 'MongoDB Atlas', 'AI Agents', 'Security'],
    link: 'https://github.com/Jalil-g/Immune-Harness',
    diagram: 'immune',
    accent: '#2f7a66',
    featured: true,
  },
  {
    title: 'History Guesser',
    year: '2026',
    summary:
      'Winner of the Reactor × Google World Models Hackathon. You walk through a live, AI-generated moment in history, video call a local for clues, then guess where and when you are.',
    highlights: [
      '20 scenes across 4,500 years, each grounded in a verified quote from H.G. Wells’ A Short History of the World',
      'Reactor world models for the walkable scene, lip-synced avatars for the locals, Gemini Live as voice fallback',
    ],
    tags: ['TypeScript', 'Next.js', 'React', 'Gemini', 'World Models'],
    image: '/images/history_guesser.webp',
    imageSize: { width: 1400, height: 788 },
    link: 'https://github.com/Jalil-g/History-guessr',
  },
  {
    title: '49 Agents IDE',
    year: '2026',
    summary:
      'An open-source 2D IDE for managing AI coding agents, terminals, git and files across projects and machines. Grew to 600+ GitHub stars.',
    highlights: [
      'Designed core features and led the Hacker News / Product Hunt launches',
      'Terminal security patch (localhost binding + per-process auth) blocked all 4 tested attack paths',
    ],
    tags: ['Node.js', 'WebSockets', 'tmux'],
    image: '/images/49agents.webp',
    imageSize: { width: 1400, height: 833 },
    imagePosition: 'left top',
    link: 'https://github.com/49-Agents/49-IDE',
    accent: '#f2701b',
  },
  {
    title: 'AI Agent Context Management',
    year: '2026',
    summary:
      'Research on what an AI agent should keep when its context gets compacted. An LLM gate decides which user instructions must survive, so long conversations stop silently dropping them.',
    highlights: [
      'Cut extraction calls by 27% at 0.976 recall',
      'A/B tested a 3-question gate on replayed multi-turn conversations, cutting false alarms by 78%',
    ],
    tags: ['Python', 'LLMs', 'AI Agents', 'Evaluation'],
    link: 'https://github.com/Jalil-g/dl-project',
    diagram: 'context',
    accent: '#8b7cf6',
  },
  {
    title: 'Air-Traffic Safety Analytics',
    year: '2025',
    summary:
      'Consulting project with the International Air Transport Association (IATA): analyzing 100K+ flight trajectories to find air-traffic safety patterns under sparse TCAS event labels.',
    highlights: ['ETL pipelines feeding real-time dashboards with under 2 s latency'],
    tags: ['Python', 'PyTorch', 'FastAPI', 'SQL', 'Data Viz'],
    image: '/images/iata.webp',
    imageSize: { width: 1400, height: 899 },
    imageFit: 'contain',
    nda: true,
  },
  {
    title: 'Dinner With a Stranger',
    year: '2025',
    summary:
      'A full-stack app that pairs students for dinner based on shared interests. It replaced a university club’s manual Google Form matching and reached 400+ users.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Docker'],
    image: '/images/dws.webp',
    imageSize: { width: 1400, height: 1078 },
    imagePosition: 'top',
    link: 'https://github.com/Jalil-g/dinner-with-a-stranger',
  },
  {
    title: 'Qarabağ vs Athletic Club Predictor',
    year: '2025',
    summary:
      'An end-to-end football analytics pipeline. It scrapes FBRef match data, engineers features and trains XGBoost and SVM models to output Win / Draw / Loss probabilities.',
    tags: ['Python', 'Pandas', 'BeautifulSoup', 'Scikit-learn', 'XGBoost', 'SVM'],
    image: '/images/qarabag_bilbao.webp',
    imageSize: { width: 1400, height: 788 },
    link: 'https://github.com/Jalil-g/match-prediction-champions-league-qarabag-vs-bilbao',
  },
  {
    title: 'DNA Evolution Simulator',
    year: '2025',
    summary:
      'An interactive simulation of genetic drift and natural selection across generations, with a FastAPI backend and a 3D React front end.',
    tags: ['FastAPI', 'Python', 'NumPy', 'React', 'Vite', 'Three.js', 'Spline'],
    image: '/images/evolution_simulator.webp',
    imageSize: { width: 1400, height: 788 },
    imagePosition: 'left top',
    link: 'https://github.com/Jalil-g/evolution-simulation',
  },
  {
    title: 'Posely',
    year: '2024',
    summary:
      'An AI pose-suggestion app. It analyzes body posture in real time with OpenCV and MediaPipe, and a custom PyTorch CNN trained on a 10K+ image dataset suggests better poses.',
    tags: ['Python', 'PyTorch', 'OpenCV', 'MediaPipe', 'FastAPI', 'Computer Vision'],
    image: '/images/posely.webp',
    imageSize: { width: 1400, height: 991 },
    link: 'https://github.com/Jalil-g/Posely',
  },
]

export type Role = {
  org: string
  role: string
  when: string
  points: string[]
}

export const experience: Role[] = [
  {
    org: 'Michelin',
    role: 'Forward Deployed Engineer, Student Consultant',
    when: 'Dec 2025 – Apr 2026',
    points: [
      'XGBoost model on 3.5M+ forklift-tire observations (82 variables) predicting end-of-life timing, 15% less error than an age-based baseline, with SHAP to prioritize high-risk tires.',
      'AI agent that books tire inspections with fleet managers and dispatches technicians, saving 5 hours a week.',
      'Eval suite of simulated emails scoring booking and tool-call accuracy, raising success from 71% to 93%.',
    ],
  },
  {
    org: 'IATA',
    role: 'Data Scientist, Student Consultant',
    when: 'Sep 2025 – Dec 2025',
    points: [
      'Analyzed 100K+ flights under sparse TCAS labels, flagging 18 high-risk airspace sectors for safety review.',
      'Built ETL pipelines and dashboards with real-time analytics under 2 s latency.',
    ],
  },
  {
    org: 'McGill University',
    role: 'Research Assistant, Reinforcement Learning',
    when: 'May 2025 – Aug 2025',
    points: [
      'Follow-up research to Raymond Chua’s NeurIPS 2024 paper across 3 environment suites, with Prof. Prémont-Schwarz.',
      'RL agent with TD(λ) eligibility traces that reached the baselines’ plateau return 10% faster.',
    ],
  },
  {
    org: 'Deloitte',
    role: 'Software Developer Intern',
    when: 'May 2024 – Aug 2024',
    points: [
      'Automated tender search across 20+ sources, from 3 hours to 15 seconds.',
      'Deployed a Dockerized tender aggregator on AWS (EC2, Lambda, S3) for a 10+ person team, saving $3K a month.',
    ],
  },
  {
    org: 'IOMETE (YC W22)',
    role: 'Software Developer Intern',
    when: 'May 2023 – Aug 2023',
    points: [
      'LangChain text-to-SQL chatbot with MongoDB semantic retrieval over table schemas, taking complex-query handling from 41% to 83%.',
      'Connected the LLM to the backend for query execution and error handling, answering in under 10 seconds.',
    ],
  },
]

export const education = [
  {
    school: 'Cornell University',
    degree: 'MEng, Computer Science',
    when: '2026 – 2027',
    detail: 'Engineering AI Agents, Deep Learning, Machine Learning, Networks and Markets, HCI & Design',
  },
  { school: 'McGill University', degree: 'BS, Statistics & Computer Science', when: '2023 – 2026', detail: 'GPA 3.72 / 4.0' },
]

export const awards = [
  { title: 'Winner', event: 'Databricks × Minerva NYC Hackathon', when: 'Dec 2026' },
  { title: 'Winner', event: 'Reactor × Google World Models Hackathon', when: 'Oct 2026' },
  { title: '3rd Place', event: 'Future Scholars National Olympiad, Azerbaijan', when: '2022' },
  { title: 'Finalist', event: 'National Olympiad in Informatics, Azerbaijan', when: '2019 – 2022' },
]

export const skills = {
  Languages: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'R', 'C', 'C++', 'Bash'],
  Frameworks: ['PyTorch', 'XGBoost', 'LangGraph', 'LangChain', 'FastAPI', 'Node.js'],
  Tools: ['Git', 'Docker', 'Kafka', 'REST', 'CI/CD', 'AWS', 'MongoDB', 'PostgreSQL'],
}

export const spoken = ['English', 'French', 'Azerbaijani', 'Turkish', 'Russian']
