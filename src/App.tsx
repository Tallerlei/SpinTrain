import { useState, useEffect, useCallback, useRef } from 'react'
import { exercises, type Exercise } from './data/exercises'
import './App.css'

type Screen = 'main' | 'detail' | 'settings'
type Category = "Alle" | "Konzentration" | "Rückruf" | "Impulskontrolle" | "Entspannung" | "Gymtricks" | "Leinenführigkeit"

const CATEGORIES: Category[] = ["Alle", "Konzentration", "Rückruf", "Impulskontrolle", "Entspannung", "Gymtricks", "Leinenführigkeit"]

const STORAGE_KEY = 'spintrain_progress'
const DARKMODE_KEY = 'spintrain_darkmode'
const USED_EXERCISES_KEY = 'spintrain_used_exercises'

const ITEM_HEIGHT = 44
const SPIN_DURATION = 3000

type Progress = { [exerciseId: string]: number }

function loadProgress(): Progress {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

function saveProgress(progress: Progress) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
}

function loadUsedExercises(): string[] {
  try {
    return JSON.parse(localStorage.getItem(USED_EXERCISES_KEY) || '[]')
  } catch {
    return []
  }
}

function saveUsedExercises(ids: string[]) {
  localStorage.setItem(USED_EXERCISES_KEY, JSON.stringify(ids))
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('main')
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem(DARKMODE_KEY) === 'true'
  })
  const [category, setCategory] = useState<Category>('Alle')
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [usedExerciseIds, setUsedExerciseIds] = useState<string[]>(loadUsedExercises)
  const [spinning, setSpinning] = useState(false)
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [reelItems, setReelItems] = useState<string[]>([])
  const [reelOffset, setReelOffset] = useState(0)
  const animRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
    localStorage.setItem(DARKMODE_KEY, String(darkMode))
  }, [darkMode])

  const getFilteredExercises = useCallback(() => {
    if (category === 'Alle') return exercises
    return exercises.filter(e => e.category === category)
  }, [category])

  const spin = useCallback(() => {
    if (spinning) return
    const allFiltered = getFilteredExercises()
    if (allFiltered.length === 0) return

    let currentUsed = usedExerciseIds
    let pool = allFiltered.filter(e => !currentUsed.includes(e.id))

    if (pool.length === 0) {
      currentUsed = []
      setUsedExerciseIds([])
      saveUsedExercises([])
      pool = allFiltered
    }

    const target = pool[Math.floor(Math.random() * pool.length)]
    setSelectedExercise(null)
    setSpinning(true)
    setScreen('main')

    const reel: string[] = []
    for (let i = 0; i < 30; i++) {
      reel.push(pool[Math.floor(Math.random() * pool.length)].name)
    }
    reel.push(target.name)
    setReelItems(reel)
    setReelOffset(0)

    const totalItems = reel.length
    const finalOffset = (totalItems - 1) * ITEM_HEIGHT

    startTimeRef.current = performance.now()

    const animate = (now: number) => {
      const elapsed = now - startTimeRef.current
      const p = Math.min(elapsed / SPIN_DURATION, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      const offset = eased * finalOffset
      setReelOffset(offset)

      if (p < 1) {
        animRef.current = requestAnimationFrame(animate)
      } else {
        setReelOffset(finalOffset)
        setSpinning(false)
        setSelectedExercise(target)
        const newUsed = [...currentUsed, target.id]
        setUsedExerciseIds(newUsed)
        saveUsedExercises(newUsed)
      }
    }

    animRef.current = requestAnimationFrame(animate)
  }, [spinning, getFilteredExercises, usedExerciseIds])

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [])

  const advanceStage = useCallback(() => {
    if (!selectedExercise) return
    const current = progress[selectedExercise.id] ?? 0
    if (current < selectedExercise.stages.length - 1) {
      const newProgress = { ...progress, [selectedExercise.id]: current + 1 }
      setProgress(newProgress)
      saveProgress(newProgress)
    }
  }, [selectedExercise, progress])

  const decreaseStage = useCallback(() => {
    if (!selectedExercise) return
    const current = progress[selectedExercise.id] ?? 0
    if (current > 0) {
      const newProgress = { ...progress, [selectedExercise.id]: current - 1 }
      setProgress(newProgress)
      saveProgress(newProgress)
    }
  }, [selectedExercise, progress])

  const filteredExercises = getFilteredExercises()
  const remainingInPool = filteredExercises.filter(e => !usedExerciseIds.includes(e.id)).length

  // ---- SETTINGS SCREEN ----
  if (screen === 'settings') {
    return (
      <div className="app">
        <header className="header">
          <button className="back-btn" onClick={() => setScreen('main')}>←</button>
          <h1 className="logo">Einstellungen</h1>
          <button className="darkmode-btn" onClick={() => setDarkMode(d => !d)}>
            {darkMode ? '☀️' : '🌙'}
          </button>
        </header>
        <div className="settings-content">
          <section className="settings-section">
            <h2 className="settings-label">Kategorie</h2>
            <div className="filters">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`filter-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </section>
          <section className="settings-section">
            <div className="pool-status">
              🎯 {remainingInPool} von {filteredExercises.length} Übungen verfügbar
            </div>
          </section>
        </div>
      </div>
    )
  }

  // ---- DETAIL SCREEN ----
  if (screen === 'detail' && selectedExercise) {
    const currentStageIndex = progress[selectedExercise.id] ?? 0
    const currentStage = selectedExercise.stages[currentStageIndex]
    const isLastStage = currentStageIndex >= selectedExercise.stages.length - 1

    return (
      <div className="app">
        <header className="header">
          <button className="back-btn" onClick={() => setScreen('main')}>←</button>
          <h1 className="logo">🐾 SpinTrain</h1>
          <button className="settings-btn" onClick={() => setScreen('settings')}>⚙️</button>
        </header>
        <main className="main detail-main">
          <div className="exercise-card">
            <div className="exercise-header">
              <span className="exercise-icon">{selectedExercise.icon}</span>
              <div>
                <h2 className="exercise-name">{selectedExercise.name}</h2>
                <span className="exercise-category">{selectedExercise.category}</span>
              </div>
            </div>

            <div className="stage-dots">
              {selectedExercise.stages.map((_, i) => (
                <div
                  key={i}
                  className={`stage-dot ${i < currentStageIndex ? 'completed' : ''} ${i === currentStageIndex ? 'current' : ''}`}
                />
              ))}
            </div>

            <div className="stage-label">
              {currentStage?.name} ({currentStageIndex + 1}/{selectedExercise.stages.length})
            </div>

            <div className="stage-description">
              {currentStage?.description}
            </div>

            <div className="action-buttons">
              {currentStageIndex > 0 && (
                <button className="decrease-stage-btn" onClick={decreaseStage}>
                  ⬅️ Stufe zurückgehen
                </button>
              )}
              {!isLastStage && (
                <button className="complete-btn" onClick={advanceStage}>
                  ✅ Stufe abgeschlossen
                </button>
              )}
              {isLastStage && (
                <div className="mastered-badge">🏆 Gemeistert!</div>
              )}
              <button className="respin-btn" onClick={spin}>
                🔄 Neu drehen
              </button>
            </div>
          </div>
        </main>
      </div>
    )
  }

  // ---- MAIN SCREEN ----
  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">🐾 SpinTrain</h1>
        <button className="settings-btn" onClick={() => setScreen('settings')}>⚙️</button>
      </header>

      <main className="main">
        <button
          className={`spin-btn ${spinning ? 'spinning' : ''} ${!spinning && !selectedExercise ? 'idle' : ''}`}
          onClick={spin}
          disabled={spinning}
        >
          {spinning ? (
            <div className="btn-reel-window">
              <div
                className="btn-reel-track"
                style={{ transform: `translateY(-${reelOffset}px)` }}
              >
                {reelItems.map((name, i) => (
                  <div key={i} className="btn-reel-item">{name}</div>
                ))}
              </div>
            </div>
          ) : selectedExercise ? (
            <span className="btn-selected-name">{selectedExercise.name}</span>
          ) : (
            <>
              <span className="btn-icon">🎰</span>
              <span className="btn-label">DREHEN!</span>
            </>
          )}
        </button>

        {selectedExercise && !spinning && (
          <button
            className="details-btn"
            onClick={() => setScreen('detail')}
          >
            📋 Details anzeigen
          </button>
        )}
      </main>
    </div>
  )
}
