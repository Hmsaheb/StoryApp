'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import { FREE_MODELS } from '@/lib/models'
import { THEMES } from '@/lib/themes'

type Step = 'info' | 'settings' | 'story'

export default function Home() {
  const [step, setStep] = useState<Step>('info')
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null)
  const [selectedModel, setSelectedModel] = useState<string>(FREE_MODELS[0].id)
  const [story, setStory] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setImageUrl(reader.result as string)
    reader.readAsDataURL(file)
  }

  const handleGenerateStory = async () => {
    if (!selectedTheme) return
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, age, theme: selectedTheme, model: selectedModel }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to generate story')
      setStory(data.story)
      setStep('story')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setStep('info')
    setName('')
    setAge('')
    setImageUrl(null)
    setSelectedTheme(null)
    setSelectedModel(FREE_MODELS[0].id)
    setStory(null)
    setError(null)
  }

  const selectedThemeObj = THEMES.find((t) => t.id === selectedTheme)
  const selectedModelObj = FREE_MODELS.find((m) => m.id === selectedModel)

  const stepIndex = step === 'info' ? 0 : step === 'settings' ? 1 : 2
  const steps = ['Child Info', 'Theme & Model', 'Your Story']

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-100 via-pink-50 to-sky-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-2">📖</div>
          <h1 className="text-4xl font-extrabold text-indigo-700 tracking-tight">
            Story<span className="text-pink-500">Magic</span>
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Personalised AI stories for every child</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all ${
                  i < stepIndex
                    ? 'bg-indigo-500 text-white'
                    : i === stepIndex
                    ? 'bg-pink-500 text-white scale-110 shadow-lg'
                    : 'bg-gray-200 text-gray-400'
                }`}
              >
                {i < stepIndex ? '✓' : i + 1}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  i === stepIndex ? 'text-pink-600' : i < stepIndex ? 'text-indigo-500' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
              {i < steps.length - 1 && (
                <div className={`w-8 h-0.5 ${i < stepIndex ? 'bg-indigo-400' : 'bg-gray-200'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
          {/* ── STEP 1: Child Info ── */}
          {step === 'info' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">Tell us about the child ✨</h2>

              {/* Photo upload */}
              <div
                className="flex flex-col items-center justify-center border-2 border-dashed border-indigo-300 rounded-2xl p-6 cursor-pointer hover:bg-indigo-50 transition-colors"
                onClick={() => fileRef.current?.click()}
              >
                {imageUrl ? (
                  <div className="relative w-28 h-28 rounded-full overflow-hidden shadow-md border-4 border-indigo-400">
                    <Image src={imageUrl} alt="Child" fill className="object-cover" />
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-indigo-400">
                    <div className="text-4xl">📸</div>
                    <span className="text-sm font-medium">Upload a photo (optional)</span>
                    <span className="text-xs text-gray-400">Click to browse</span>
                  </div>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </div>
              {imageUrl && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setImageUrl(null)
                  }}
                  className="text-xs text-red-400 hover:underline w-full text-center"
                >
                  Remove photo
                </button>
              )}

              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Child&apos;s Name <span className="text-pink-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Emma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-base"
                />
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm font-semibold text-gray-600 mb-1">
                  Age <span className="text-pink-500">*</span>
                </label>
                <input
                  type="number"
                  placeholder="e.g. 7"
                  min={1}
                  max={18}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 text-base"
                />
              </div>

              <button
                disabled={!name.trim() || !age}
                onClick={() => setStep('settings')}
                className="w-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold py-3 rounded-xl text-base disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shadow-md"
              >
                Next: Choose Theme →
              </button>
            </div>
          )}

          {/* ── STEP 2: Theme & Model ── */}
          {step === 'settings' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">Choose a theme &amp; model 🎨</h2>

              {/* Theme grid */}
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-3">Story Theme</p>
                <div className="grid grid-cols-2 gap-3">
                  {THEMES.map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => setSelectedTheme(theme.id)}
                      className={`relative flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all text-center ${
                        selectedTheme === theme.id
                          ? `${theme.selectedBg} ${theme.border} shadow-md scale-[1.02]`
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {selectedTheme === theme.id && (
                        <span className="absolute top-2 right-2 text-indigo-600 text-xs font-bold">✓</span>
                      )}
                      <span className="text-3xl">{theme.emoji}</span>
                      <span className="font-bold text-gray-800 text-sm">{theme.name}</span>
                      <span className="text-xs text-gray-500 leading-tight">{theme.description}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Model selector */}
              <div>
                <p className="text-sm font-semibold text-gray-600 mb-3">AI Model (all free)</p>
                <div className="space-y-2">
                  {FREE_MODELS.map((model) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model.id)}
                      className={`w-full flex items-start gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                        selectedModel === model.id
                          ? 'border-indigo-400 bg-indigo-50 shadow-sm'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex-shrink-0 mt-0.5">
                        <span
                          className={`inline-block text-xs font-bold px-2 py-0.5 rounded-full ${
                            selectedModel === model.id
                              ? 'bg-indigo-500 text-white'
                              : 'bg-gray-100 text-gray-600'
                          }`}
                        >
                          {model.badge}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-gray-800 text-sm">{model.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5 leading-tight">{model.description}</p>
                      </div>
                      {selectedModel === model.id && (
                        <span className="ml-auto text-indigo-500 flex-shrink-0 font-bold">✓</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm">
                  ⚠️ {error}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setStep('info')}
                  className="flex-1 border-2 border-gray-300 text-gray-600 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  ← Back
                </button>
                <button
                  disabled={!selectedTheme || loading}
                  onClick={handleGenerateStory}
                  className="flex-[2] bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold py-3 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity shadow-md flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin inline-block">⏳</span>
                      Writing your story…
                    </>
                  ) : (
                    '✨ Generate Story'
                  )}
                </button>
              </div>
            </div>
          )}

          {/* ── STEP 3: Story ── */}
          {step === 'story' && story && (
            <div className="space-y-6">
              {/* Story header */}
              <div className="flex items-center gap-4">
                {imageUrl && (
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-4 border-indigo-300 shadow flex-shrink-0">
                    <Image src={imageUrl} alt={name} fill className="object-cover" />
                  </div>
                )}
                <div>
                  <h2 className="text-xl font-extrabold text-gray-800">
                    {name}&apos;s {selectedThemeObj?.emoji} {selectedThemeObj?.name} Story
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Written by{' '}
                    <span className="font-medium text-indigo-500">{selectedModelObj?.name}</span>
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-100" />

              {/* Story content */}
              <div
                className={`rounded-2xl p-5 border-l-4 ${
                  selectedThemeObj
                    ? `${selectedThemeObj.selectedBg} ${selectedThemeObj.border}`
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="space-y-3 text-gray-700 leading-relaxed text-sm sm:text-base">
                  {story
                    .split('\n\n')
                    .filter(Boolean)
                    .map((para, i) => (
                      <p key={i}>{para.trim()}</p>
                    ))}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 flex-wrap">
                <button
                  onClick={() => {
                    setStep('settings')
                    setStory(null)
                    setError(null)
                  }}
                  className="flex-1 border-2 border-indigo-300 text-indigo-600 font-semibold py-3 rounded-xl hover:bg-indigo-50 transition-colors text-sm"
                >
                  🔄 New Story
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-md text-sm"
                >
                  🏠 Start Over
                </button>
                <button
                  onClick={() => {
                    const blob = new Blob([story], { type: 'text/plain' })
                    const url = URL.createObjectURL(blob)
                    const a = document.createElement('a')
                    a.href = url
                    a.download = `${name}-${selectedTheme}-story.txt`
                    a.click()
                    URL.revokeObjectURL(url)
                  }}
                  className="flex-1 border-2 border-pink-300 text-pink-600 font-semibold py-3 rounded-xl hover:bg-pink-50 transition-colors text-sm"
                >
                  💾 Save Story
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Powered by <span className="font-medium text-indigo-400">OpenRouter</span> · Free AI models · Made with ❤️ for
          kids
        </p>
      </div>
    </main>
  )
}
