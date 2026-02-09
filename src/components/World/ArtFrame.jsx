import { Text } from '@react-three/drei'
import { CylinderCollider, RigidBody } from '@react-three/rapier'
import { useRef, useState } from 'react'
import { useGame } from '../../context/GameContext'

export default function ArtFrame({ position, rotation, title, number, color = 'black' }) {
    const { openDetail } = useGame()
    const [hovered, setHovered] = useState(false)

    const handleEnter = ({ other }) => {
        if (other.rigidBodyObject.name === "player") {
            setHovered(true)
            // Auto-open detail view when entering the zone
            openDetail({ title, content: number, type: 'resume' })
        }
    }

    const handleExit = ({ other }) => {
        if (other.rigidBodyObject.name === "player") {
            setHovered(false)
        }
    }

    return (
        <group position={position} rotation={rotation}>
            {/* Frame */}
            <mesh position={[0, 0, 0.05]} castShadow receiveShadow>
                <boxGeometry args={[3, 4, 0.1]} />
                <meshStandardMaterial color="#1a1a1a" />
            </mesh>

            {/* Canvas / Image Placeholder */}
            <mesh position={[0, 0, 0.11]}>
                <planeGeometry args={[2.5, 3.5]} />
                <meshStandardMaterial color="#f0f0f0" />
            </mesh>

            {/* Content: Text or Sribble */}
            {color === 'text' ? (
                <Text
                    position={[0, 0, 0.12]}
                    fontSize={0.15}
                    color="black"
                    anchorY="middle"
                    textAlign="left"
                    maxWidth={2.2}
                    lineHeight={1.2}
                >
                    {title.toUpperCase()}
                    {'\n\n'}
                    {number}
                </Text>
            ) : (
                <mesh position={[0, 0, 0.12]}>
                    <planeGeometry args={[2, 2.5]} />
                    <meshStandardMaterial color={color} wireframe />
                </mesh>
            )}

            {/* Label */}
            <Text
                position={[0, -2.5, 0.05]}
                fontSize={0.2}
                color="white"
                anchorX="center"
                anchorY="top"
            >
                {number.length < 10 ? `${number} - ` : ''}{title}
            </Text>

            {/* Spotlight Visual on Floor */}
            <mesh position={[0, -2.5, 2]} rotation={[-Math.PI / 2, 0, 0]}>
                <circleGeometry args={[1, 32]} />
                <meshBasicMaterial color="yellow" opacity={0.2} transparent />
            </mesh>

            {/* Trigger Zone */}
            <RigidBody type="fixed" sensor onIntersectionEnter={handleEnter} onIntersectionExit={handleExit}>
                {/* Invisible cylinder for physics */}
                <mesh position={[0, -2.5, 2]} visible={false}>
                    <cylinderGeometry args={[1, 1, 2]} />
                </mesh>
                <CylinderCollider args={[1, 1]} position={[0, -2.5, 2]} />
            </RigidBody>

            {/* Spotlight for dramatic effect */}
            <spotLight
                position={[0, 3, 2]}
                angle={0.5}
                penumbra={1}
                intensity={2}
                castShadow
                target-position={[0, 0, 0]}
            />
        </group>
    )
}
