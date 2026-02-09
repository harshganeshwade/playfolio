import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import Experience from './Experience'
import Interface from './components/UI/Interface'
import DetailView from './components/UI/DetailView'
import CreativeLoader from './components/UI/CreativeLoader'
import Joystick from './components/UI/Joystick'
import { KeyboardControls, useContextBridge, useProgress } from '@react-three/drei'
import { GameProvider, GameContext } from './context/GameContext'

function Scene() {
  const ContextBridge = useContextBridge(GameContext)
  return (
    <Canvas
      shadows
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: [0, 4, 8]
      }}
    >
      <ContextBridge>
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </ContextBridge>
    </Canvas>
  )
}

function App() {
  const { progress } = useProgress()
  const [fakeProgress, setFakeProgress] = useState(0)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    // Simulate progress to ensure loader always completes smoothly
    // even if assets are cached or few
    let interval = setInterval(() => {
      setFakeProgress(old => {
        if (old >= 100) {
          clearInterval(interval)
          return 100
        }
        // Increment amount
        return old + 2
      })
    }, 20) // 100 / 2 * 20ms = ~1000ms minimum load time

    return () => clearInterval(interval)
  }, [])

  // Calculate effective progress (max of real vs fake)
  const displayProgress = Math.max(progress, fakeProgress)

  useEffect(() => {
    if (displayProgress === 100) {
      // Small delay after hitting 100% so user sees it
      const timeout = setTimeout(() => setLoaded(true), 500)
      return () => clearTimeout(timeout)
    }
  }, [displayProgress])

  return (
    <GameProvider>
      <KeyboardControls
        map={[
          { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
          { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
          { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
          { name: 'right', keys: ['ArrowRight', 'KeyD'] },
          { name: 'jump', keys: ['Space'] },
        ]}
      >
        {!loaded && <CreativeLoader progress={displayProgress} />}
        <Scene />
        <Interface />
        <DetailView />
        <Joystick />
      </KeyboardControls>
    </GameProvider>
  )
}

export default App
