import { NextRequest, NextResponse } from 'next/server'
import { THEMES } from '@/lib/themes'

export async function POST(req: NextRequest) {
  try {
    const { name, age, theme: themeId, model } = await req.json()

    if (!name || !age || !themeId || !model) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const themeObj = THEMES.find((t) => t.id === themeId)
    if (!themeObj) {
      return NextResponse.json({ error: 'Invalid theme' }, { status: 400 })
    }

    const prompt = `You are a warm, imaginative children's story writer. Write a fun, engaging, age-appropriate story starring a child named ${name} who is ${age} years old as the brave main hero. The story is set in ${themeObj.prompt}.

Requirements:
- Make ${name} the main character who drives the adventure
- Tailor the language and complexity to be perfect for a ${age}-year-old
- Length: 450–550 words
- Use 4–6 clear paragraphs
- Include a clear beginning, exciting middle, and a satisfying positive ending
- End with a heartwarming moral or positive message
- Use vivid, colorful, descriptive language that sparks imagination
- Do not use scary or inappropriate content

Write only the story — no title, no preamble, no "Here is a story" intro. Begin directly with the first paragraph of the story.`

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'https://storyapp.local',
        'X-Title': 'StoryApp for Kids',
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 800,
        temperature: 0.85,
      }),
    })

    if (!response.ok) {
      const err = await response.json().catch(() => ({}))
      const message =
        (err as { error?: { message?: string } })?.error?.message || response.statusText
      return NextResponse.json({ error: `OpenRouter error: ${message}` }, { status: response.status })
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>
    }
    const story = data.choices?.[0]?.message?.content?.trim()

    if (!story) {
      return NextResponse.json({ error: 'No story returned from model' }, { status: 500 })
    }

    return NextResponse.json({ story })
  } catch (err) {
    console.error('Story generation error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
