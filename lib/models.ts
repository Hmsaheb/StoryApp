export interface Model {
  id: string
  name: string
  description: string
  badge: string
}

export const FREE_MODELS: Model[] = [
  {
    id: 'google/gemma-4-31b-it:free',
    name: 'Google Gemma 4 31B',
    description: "Google's powerful 31B multimodal model — great for rich, detailed stories",
    badge: '31B',
  },
  {
    id: 'google/gemma-4-26b-a4b-it:free',
    name: 'Google Gemma 4 26B',
    description: 'Efficient Google model with strong creative writing capabilities',
    badge: '26B',
  },
  {
    id: 'nvidia/nemotron-3-ultra-550b-a55b:free',
    name: 'NVIDIA Nemotron Ultra 550B',
    description: 'Frontier-level reasoning model with exceptional storytelling depth',
    badge: '550B ⚡',
  },
  {
    id: 'nvidia/nemotron-3-super-120b-a12b:free',
    name: 'NVIDIA Nemotron Super 120B',
    description: "Balanced performance and quality for engaging children's stories",
    badge: '120B',
  },
  {
    id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
    name: 'NVIDIA Nemotron Nano 30B',
    description: 'Fast and responsive — good for quick story generation',
    badge: '30B',
  },
  {
    id: 'nex-agi/nex-n2-pro:free',
    name: 'Nex AGI N2 Pro',
    description: 'Agentic model with multimodal support and creative capabilities',
    badge: 'Pro',
  },
]
