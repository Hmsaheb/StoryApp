export interface Theme {
  id: string
  name: string
  emoji: string
  description: string
  gradient: string
  selectedBg: string
  border: string
  prompt: string
}

export const THEMES: Theme[] = [
  {
    id: 'fantasy',
    name: 'Fantasy',
    emoji: '🧙‍♂️',
    description: 'Dragons, magic & enchanted kingdoms',
    gradient: 'from-purple-500 to-indigo-600',
    selectedBg: 'bg-purple-100',
    border: 'border-purple-400',
    prompt:
      'a magical fantasy world filled with friendly dragons, wise wizards, enchanted forests, mystical creatures, and ancient kingdoms',
  },
  {
    id: 'funny',
    name: 'Funny',
    emoji: '😂',
    description: 'Silly adventures full of laughs',
    gradient: 'from-yellow-400 to-orange-500',
    selectedBg: 'bg-yellow-100',
    border: 'border-yellow-400',
    prompt:
      'a hilarious, silly adventure filled with funny misunderstandings, goofy characters, slapstick humor, and unexpected comedic twists',
  },
  {
    id: 'scifi',
    name: 'Sci-Fi',
    emoji: '🚀',
    description: 'Space, robots & future technology',
    gradient: 'from-cyan-500 to-blue-600',
    selectedBg: 'bg-cyan-100',
    border: 'border-cyan-400',
    prompt:
      'an exciting futuristic sci-fi adventure with spaceships, friendly robots, alien planets, warp drives, and amazing advanced technology',
  },
  {
    id: 'scary',
    name: 'Scary',
    emoji: '👻',
    description: 'Spooky tales for brave hearts',
    gradient: 'from-gray-700 to-slate-900',
    selectedBg: 'bg-gray-100',
    border: 'border-gray-500',
    prompt:
      'a mildly spooky, age-appropriate adventure with friendly ghosts, mysterious haunted mansions, thrilling mysteries to solve, and a fun Halloween-like atmosphere (keep it entirely child-friendly, no nightmares)',
  },
]
