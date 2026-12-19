import { useState } from 'react'
import { BottomNav, type AppTab } from './components/BottomNav.tsx'
import { AppProvider, useAppState } from './state/AppContext.tsx'
import { GlossaryView } from './views/GlossaryView.tsx'
import { LearnView } from './views/LearnView.tsx'
import { LessonPlayer } from './views/LessonPlayer.tsx'
import { ReviewView } from './views/ReviewView.tsx'

function Shell() {
  const { ready, error, dueCount } = useAppState()
  const [tab, setTab] = useState<AppTab>('learn')
  const [lessonId, setLessonId] = useState<string | null>(null)

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <div className="text-center">
          <p className="deva text-5xl text-terracotta">सू</p>
          <p className="mt-3 font-extrabold">Loading SutraStep…</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-2xl font-extrabold">Could not open local progress</h1>
        <p className="mt-2 text-muted">{error}</p>
      </div>
    )
  }

  return (
    <div className="min-h-dvh">
      <main className={lessonId ? '' : 'safe-bottom'}>
        {tab === 'learn' ? (
          <LearnView
            onStartLesson={setLessonId}
            onOpenReview={() => setTab('review')}
          />
        ) : null}
        {tab === 'review' ? <ReviewView /> : null}
        {tab === 'glossary' ? <GlossaryView /> : null}
      </main>
      {lessonId ? null : <BottomNav tab={tab} dueCount={dueCount} onChange={setTab} />}
      {lessonId ? <LessonPlayer lessonId={lessonId} onClose={() => setLessonId(null)} /> : null}
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  )
}
