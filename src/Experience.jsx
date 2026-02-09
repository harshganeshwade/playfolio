import { Physics } from '@react-three/rapier'
import GalleryRoom from './components/World/GalleryRoom'
import Character from './components/Player/Character'
import { OrbitControls } from '@react-three/drei'

export default function Experience() {
    return <>
        <color args={['#ffffff']} attach="background" />
        <fog attach="fog" args={['#ffffff', 10, 20]} />

        <Physics debug={false}>
            <GalleryRoom />
            <Character />
        </Physics>

        {/* Lights */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
    </>
}
