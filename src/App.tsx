import { useEffect, useMemo, useRef, useState } from 'react'
import { Streamdown } from 'streamdown'
import { buildStreamFrames, markdownSamples } from './lib/demo-data'

type TimerHandle = ReturnType<typeof window.setTimeout>

const streamAnimation = {
  animation: 'fadeIn' as const,
  duration: 220,
  stagger: 0.012,
  sep: 'word' as const,
}

function App() {
  const [activeSampleId, setActiveSampleId] = useState(markdownSamples[0].id)
  const [editorValue, setEditorValue] = useState(markdownSamples[0].markdown)
  const [previewValue, setPreviewValue] = useState(markdownSamples[0].markdown)
  const [isStreaming, setIsStreaming] = useState(false)
  const frameTimerRef = useRef<TimerHandle | null>(null)

  const activeSample = useMemo(
    () => markdownSamples.find((sample) => sample.id === activeSampleId) ?? markdownSamples[0],
    [activeSampleId],
  )

  useEffect(() => {
    return () => {
      if (frameTimerRef.current) {
        window.clearTimeout(frameTimerRef.current)
      }
    }
  }, [])

  const stopStreaming = () => {
    if (frameTimerRef.current) {
      window.clearTimeout(frameTimerRef.current)
      frameTimerRef.current = null
    }

    setIsStreaming(false)
  }

  const startStreaming = () => {
    stopStreaming()

    const frames = buildStreamFrames(editorValue, 18)

    if (frames.length <= 1) {
      setPreviewValue(editorValue)
      return
    }

    setIsStreaming(true)
    setPreviewValue(frames[0])

    let index = 1

    const tick = () => {
      if (index >= frames.length) {
        setPreviewValue(editorValue)
        setIsStreaming(false)
        frameTimerRef.current = null
        return
      }

      setPreviewValue(frames[index])
      index += 1
      frameTimerRef.current = window.setTimeout(tick, 70)
    }

    frameTimerRef.current = window.setTimeout(tick, 70)
  }

  const handleEditorChange = (value: string) => {
    stopStreaming()
    setEditorValue(value)
    setPreviewValue(value)
  }

  const handleSampleSelect = (sampleId: string) => {
    const nextSample = markdownSamples.find((sample) => sample.id === sampleId)

    if (!nextSample) {
      return
    }

    stopStreaming()
    setActiveSampleId(nextSample.id)
    setEditorValue(nextSample.markdown)
    setPreviewValue(nextSample.markdown)
  }

  return (
    <main className="app-shell">
      <header className="hero-bar">
        <div>
          <p className="eyebrow">streamdown.ai / demo</p>
          <h1>Streamdown Malformed Markdown Lab</h1>
          <p className="hero-copy">
            Try intentionally messy Markdown on the left, then inspect how Streamdown renders
            adjacent emphasis, unfinished formatting, and partial blocks on the right.
          </p>
        </div>

        <button className="stream-button" type="button" onClick={startStreaming} disabled={isStreaming}>
          {isStreaming ? 'Streaming…' : 'Simulate stream'}
        </button>
      </header>

      <section className="sample-strip" aria-label="Malformed sample presets">
        {markdownSamples.map((sample) => (
          <button
            key={sample.id}
            className={sample.id === activeSampleId ? 'sample-button is-active' : 'sample-button'}
            type="button"
            onClick={() => handleSampleSelect(sample.id)}
          >
            <span>{sample.title}</span>
            <small>{sample.description}</small>
          </button>
        ))}
      </section>

      <section className="workspace">
        <section className="panel editor-panel">
          <div className="panel-heading">
            <div>
              <p className="panel-kicker">Input</p>
              <h2>Markdown input</h2>
            </div>
            <span className="panel-meta">{editorValue.length} chars</span>
          </div>

          <label className="sr-only" htmlFor="markdown-input">
            Markdown input
          </label>
          <textarea
            id="markdown-input"
            aria-label="Markdown input"
            className="markdown-editor"
            value={editorValue}
            onChange={(event) => handleEditorChange(event.target.value)}
            spellCheck={false}
          />
        </section>

        <section className="panel preview-panel" aria-label="Rendered preview" role="region">
          <div className="panel-heading">
            <div>
              <p className="panel-kicker">Output</p>
              <h2>Rendered preview</h2>
            </div>
            <span className={isStreaming ? 'panel-meta is-live' : 'panel-meta'}>
              {isStreaming ? 'Streaming now' : 'Static render'}
            </span>
          </div>

          <div className="sample-note">
            <strong>{activeSample.title}</strong>
            <span>{activeSample.description}</span>
          </div>

          <div className="preview-surface">
            <Streamdown
              animated={streamAnimation}
              className="streamdown-preview"
              isAnimating={isStreaming}
              mode={isStreaming ? 'streaming' : 'static'}
              parseIncompleteMarkdown
            >
              {previewValue}
            </Streamdown>
          </div>
        </section>
      </section>
    </main>
  )
}

export default App
