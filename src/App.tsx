import { useState, useEffect, useCallback, useRef } from 'react'
import { exercises, type Exercise } from './data/exercises'
import './App.css'

type Category = "Alle" | "Konzentration" | "Rückruf" | "Impulskontrolle" | "Entspannung" | "Gymtricks" | "Leinenführigkeit"

const CATEGORIES: Category[] = ["Alle", "Konzentration", "Rückruf", "Impulskontrolle", "Entspannung", "Gymtricks", "Leinenführigkeit"]

const STORAGE_KEY = 'spintrain_progress'
const DARKMODE_KEY = 'spintrain_darkmode'
const USED_EXERCISES_KEY = 'spintrain_used_exercises'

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
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem(DARKMODE_KEY) === 'true'
  })
  const [category, setCategory] = useState<Category>('Alle')
  const [progress, setProgress] = useState<Progress>(loadProgress)
  const [usedExerciseIds, setUsedExerciseIds] = useState<string[]>(loadUsedExercises)
  const [spinning, setSpinning] = useState(false)
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null)
  const [showDetail, setShowDetail] = useState(false)
  const [reelItems, setReelItems] = useState<string[]>([])
  const [reelOffset, setReelOffset] = useState(0)
  const animRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)
  const ITEM_HEIGHT = 60
  const SPIN_DURATION = 5000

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

    // Determine available pool: filtered exercises not yet used in this round
    let currentUsed = usedExerciseIds
    let pool = allFiltered.filter(e => !currentUsed.includes(e.id))

    // If all exercises in the current filter have been done, start a new round
    if (pool.length === 0) {
      currentUsed = []
      setUsedExerciseIds([])
      saveUsedExercises([])
      pool = allFiltered
    }

    const target = pool[Math.floor(Math.random() * pool.length)]
    setSelectedExercise(null)
    setShowDetail(false)
    setSpinning(true)

    const reel: string[] = []
    for (let i = 0; i < 30; i++) {
      reel.push(pool[Math.floor(Math.random() * pool.length)].name)
    }
    reel.push(target.name)
    setReelItems(reel)
    setReelOffset(0)

    const totalItems = reel.length
    const finalOffset = (totalItems - 2) * ITEM_HEIGHT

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

  const currentStageIndex = selectedExercise ? (progress[selectedExercise.id] ?? 0) : 0
  const currentStage = selectedExercise?.stages[currentStageIndex]
  const isLastStage = selectedExercise ? currentStageIndex >= selectedExercise.stages.length - 1 : false

  const filteredExercises = getFilteredExercises()
  const remainingInPool = filteredExercises.filter(e => !usedExerciseIds.includes(e.id)).length

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">🐾 SpinTrain</h1>
        <button className="darkmode-btn" onClick={() => setDarkMode(d => !d)}>
          {darkMode ? '☀️' : '🌙'}
        </button>
      </header>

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

      <div className="pool-status" aria-label={`${remainingInPool} von ${filteredExercises.length} Übungen verfügbar`}>
        🎯 {remainingInPool} von {filteredExercises.length} Übungen verfügbar
      </div>

      <main className="main">
        <div className="reel-container">
          <div className="reel-window">
            <div
              className="reel-track"
              style={{ transform: `translateY(-${reelOffset}px)` }}
            >
              {reelItems.length > 0 ? reelItems.map((name, i) => (
                <div key={i} className="reel-item">{name}</div>
              )) : (
                <>
                  <div className="reel-item reel-placeholder">Konzentration</div>
                  <div className="reel-item reel-placeholder">Impulskontrolle</div>
                  <div className="reel-item reel-placeholder">Gymtricks</div>
                </>
              )}
            </div>
          </div>
        </div>

        <button
          className={`spin-btn ${spinning ? 'spinning' : ''} ${!spinning && !selectedExercise ? 'idle' : ''}`}
          onClick={spin}
          disabled={spinning}
        >
          {spinning ? '⏳' : '🎰'}
          <span>{spinning ? 'Dreht...' : 'DREHEN!'}</span>
        </button>

        {selectedExercise && !spinning && (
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

            <button
              className="detail-toggle"
              onClick={() => setShowDetail(d => !d)}
            >
              {showDetail ? '▲ Beschreibung verbergen' : '▼ Beschreibung anzeigen'}
            </button>

            {showDetail && (
              <div className="stage-description">
                {currentStage?.description}
              </div>
            )}

            <div className="action-buttons">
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
        )}
      </main>
    </div>
  )
}
