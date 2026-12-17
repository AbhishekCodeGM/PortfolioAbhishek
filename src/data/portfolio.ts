export type VisualKey = 'nanogpt' | 'orchestra' | 'byteforge' | 'atlas'

export interface Project {
  id: string
  index: string
  title: string
  kicker: string
  description: string
  highlights: string[]
  meta: string[]
  tags: string[]
  year: string
  bg: string
  fg: string
  visual: VisualKey
  repo: string
}

export interface Capability {
  index: string
  title: string
  description: string
  tags: string[]
}

export interface Stat {
  value: string
  prefix?: string
  suffix?: string
  label: string
}

export interface Experiment {
  title: string
  description: string
  year: string
  tag: string
  href: string
}

export interface StackCategory {
  label: string
  index: string
  items: string[]
}

export const profile = {
  name: 'Abhishek Chaudhuri',
  shortName: 'abhishek',
  firstName: 'Abhishek',
  role: 'AI / ML Engineer',
  email: 'hello@abhishek.dev',
  availability: 'Open to AI/ML roles & collaborations',
  socials: [
    { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/', icon: 'x' },
    { label: 'Hugging Face', href: 'https://huggingface.co/', icon: 'huggingface' },
  ],
} as const

export const navItems = [
  { label: 'About', href: '#about', index: '01' },
  { label: 'Work', href: '#work', index: '02' },
  { label: 'Craft', href: '#craft', index: '03' },
  { label: 'Stack', href: '#stack', index: '04' },
  { label: 'Contact', href: '#contact', index: '05' },
] as const

export const tickerItems = [
  'nanoGPT from scratch',
  'multi-agent systems',
  'LLM inference',
  'retrieval-augmented generation',
  'fine-tuning',
  'MLOps',
  'open source',
]

export const aboutText =
  "I'm Abhishek — an AI/ML engineer who learns best by building. I wrote a GPT-style transformer from scratch to understand every tensor moving inside it, then designed a multi-agent system where specialised agents plan, call tools and critique each other until the job is done. I care about the whole stack: clean data, honest evals, fast inference and interfaces that make intelligence feel effortless."

export const stats: Stat[] = [
  { value: '10.6', suffix: 'M', label: 'parameters in nanoGPT, trained from scratch' },
  { value: '04', label: 'specialist agents in my orchestration mesh' },
  { value: '1.47', label: 'validation loss on TinyShakespeare' },
  { value: '08', label: 'models, tools & systems shipped end to end' },
]

export const projects: Project[] = [
  {
    id: 'nanogpt',
    index: '01',
    title: 'nanoGPT',
    kicker: 'Decoder-only transformer · from scratch',
    description:
      'A GPT modelled on the GPT-2 architecture, written from an empty file in raw PyTorch: character tokenizer, multi-head causal self-attention, feed-forward blocks and a training loop I can explain line by line. 10.6M parameters, 5,000 steps, validation loss 1.4697 — and it writes like Shakespeare.',
    highlights: [
      'Multi-head causal self-attention with KV-cache',
      'Byte-level tokenizer + sample generation',
      'Cosine LR schedule · AdamW · mixed precision',
    ],
    meta: ['6 layers', '6 heads', '384 d_model', '10.65M params'],
    tags: ['PyTorch', 'Transformers', 'Training loops'],
    year: '2026',
    bg: '#c9f158',
    fg: '#0b0b0d',
    visual: 'nanogpt',
    repo: 'https://github.com/',
  },
  {
    id: 'orchestra',
    index: '02',
    title: 'Orchestra',
    kicker: 'Multi-agent system · orchestration runtime',
    description:
      'A multi-agent runtime where a planner decomposes a goal into tasks, specialist agents — researcher, coder, critic — execute them with tools, and a shared memory plus critic loop keeps the mesh honest. Built around a custom orchestrator, not a black-box framework.',
    highlights: [
      'Planner → specialists → critic self-correction loop',
      'Tool calling with retries and full run traces',
      'Shared vector + scratchpad memory between agents',
    ],
    meta: ['4 agent roles', 'shared memory', 'self-critique loop'],
    tags: ['Multi-agent', 'Tool calling', 'Python', 'Redis'],
    year: '2026',
    bg: '#b0a2ff',
    fg: '#0b0b0d',
    visual: 'orchestra',
    repo: 'https://github.com/',
  },
  {
    id: 'byteforge',
    index: '03',
    title: 'ByteForge',
    kicker: 'BPE tokenizer · algorithms from scratch',
    description:
      'A byte-pair encoding tokenizer with zero dependencies: trains merges on any text corpus, handles unicode cleanly and encodes in milliseconds. The next upgrade path for nanoGPT — moving from characters to learned subwords.',
    highlights: [
      'BPE merge training from any raw corpus',
      'Unicode-safe encode / decode pipeline',
      'Sub-millisecond tokenization in pure Python',
    ],
    meta: ['0 dependencies', 'byte-level', 'any corpus'],
    tags: ['Tokenization', 'NLP', 'Algorithms'],
    year: '2025',
    bg: '#ff9a62',
    fg: '#0b0b0d',
    visual: 'byteforge',
    repo: 'https://github.com/',
  },
  {
    id: 'atlas',
    index: '04',
    title: 'Atlas',
    kicker: 'RAG research copilot · retrieval & memory',
    description:
      'A retrieval-augmented research assistant that reads long documents, retrieves with hybrid search plus re-ranking, and answers with citations you can click. Built to show its work — not hallucinate it.',
    highlights: [
      'Hybrid dense + lexical retrieval with re-ranking',
      'Streaming answers with inline source citations',
      'Eval harness for groundedness and recall',
    ],
    meta: ['hybrid search', 're-ranking', 'cited answers'],
    tags: ['RAG', 'Embeddings', 'FastAPI', 'React'],
    year: '2025',
    bg: '#ecebe4',
    fg: '#0b0b0d',
    visual: 'atlas',
    repo: 'https://github.com/',
  },
]

export const experiments: Experiment[] = [
  {
    title: 'micro-autograd',
    description: 'Scalar reverse-mode autodiff engine, built to demystify backprop.',
    year: '2025',
    tag: 'Autograd',
    href: 'https://github.com/',
  },
  {
    title: 'spec-decode',
    description: 'Speculative decoding benchmark — draft model vs. target model tokens/sec.',
    year: '2025',
    tag: 'Inference',
    href: 'https://github.com/',
  },
  {
    title: 'lora-lab',
    description: 'LoRA / QLoRA fine-tuning experiments on small instruction models.',
    year: '2025',
    tag: 'Fine-tuning',
    href: 'https://github.com/',
  },
  {
    title: 'head-lens',
    description: 'Attention visualiser that plots every head on a sentence as it runs.',
    year: '2026',
    tag: 'Interpretability',
    href: 'https://github.com/',
  },
]

export const capabilities: Capability[] = [
  {
    index: '01',
    title: 'LLM Pre-training & Fine-tuning',
    description:
      'Decoder-only transformers, tokenizers, training loops, evals and LoRA / QLoRA fine-tunes. I like knowing where every gradient comes from.',
    tags: ['PyTorch', 'Transformers', 'LoRA'],
  },
  {
    index: '02',
    title: 'Multi-Agent Systems',
    description:
      'Planners, specialists, critics and shared memory. I design agent meshes that decompose messy goals and verify their own work.',
    tags: ['Orchestration', 'Tool calling', 'Memory'],
  },
  {
    index: '03',
    title: 'Retrieval & Memory',
    description:
      'Hybrid retrieval, re-ranking, chunking strategies and evaluation that keeps answers grounded, cited and fast.',
    tags: ['Embeddings', 'Vector DBs', 'Evals'],
  },
  {
    index: '04',
    title: 'Inference & Optimization',
    description:
      'KV-cache, quantization, batching and speculative decoding — squeezing latency until tokens fly.',
    tags: ['vLLM', 'CUDA', 'Quantization'],
  },
  {
    index: '05',
    title: 'MLOps & Product',
    description:
      'From experiment tracking to streaming APIs and polished front-ends. A model is not shipped until someone can use it.',
    tags: ['FastAPI', 'Docker', 'React'],
  },
]

export const stackMarquee = [
  'PYTORCH',
  'PYTHON',
  'CUDA',
  'TRITON',
  'TRANSFORMERS',
  'vLLM',
  'FASTAPI',
  'REACT',
  'DOCKER',
  'REDIS',
  'POSTGRES',
  'W&B',
]

export const stackCategories: StackCategory[] = [
  {
    index: 'A',
    label: 'Modelling',
    items: [
      'PyTorch',
      'JAX',
      'Transformers',
      'CUDA',
      'Triton',
      'bitsandbytes',
      'LoRA / QLoRA',
      'Weights & Biases',
    ],
  },
  {
    index: 'B',
    label: 'Agents & Retrieval',
    items: [
      'Tool calling',
      'Orchestration',
      'vLLM',
      'FAISS',
      'pgvector',
      'Redis',
      'MCP',
      'Eval harnesses',
    ],
  },
  {
    index: 'C',
    label: 'Product Engineering',
    items: ['Python', 'FastAPI', 'TypeScript', 'React', 'Docker', 'AWS', 'Postgres', 'Linux'],
  },
]
