import { useEffect, useState } from 'react'
import './App.css'

type Health = {
  status: string
  database: string
  message?: string
}

type HealthState =
  | { kind: 'loading' }
  | { kind: 'loaded'; health: Health }
  | { kind: 'failed'; message: string }

function App() {
  const [state, setState] = useState<HealthState>({ kind: 'loading' })

  useEffect(() => {
    // frontend → backend → db がつながっているかを、起動時に 1 回だけ確かめる
    fetch('/api/health')
      .then(async (response) => {
        const health = (await response.json()) as Health
        setState({ kind: 'loaded', health })
      })
      .catch((error: unknown) => {
        setState({ kind: 'failed', message: String(error) })
      })
  }, [])

  return (
    <main>
      <h1>習慣・振り返りジャーナル</h1>
      <section>
        <h2>接続の状態</h2>
        {state.kind === 'loading' && <p>確認中…</p>}
        {state.kind === 'loaded' && (
          <dl>
            <dt>API</dt>
            <dd>{state.health.status}</dd>
            <dt>データベース</dt>
            <dd>{state.health.database}</dd>
          </dl>
        )}
        {state.kind === 'failed' && <p>API に接続できません: {state.message}</p>}
      </section>
    </main>
  )
}

export default App
