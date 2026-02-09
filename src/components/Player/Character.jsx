import { useKeyboardControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { RigidBody } from '@react-three/rapier'
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useGame } from '../../context/GameContext'

export default function Character() {
    const body = useRef()
    const [subscribeKeys, getKeys] = useKeyboardControls()

    // Handle Reset & Teleport from Context
    const { resetPosition, targetPosition, joystickData, jumpPressed } = useGame()

    useEffect(() => {
        if (jumpPressed) jumpLogic()
    }, [jumpPressed])

    useFrame((state, delta) => {
        const { forward, backward, left, right } = getKeys()

        const impulse = { x: 0, y: 0, z: 0 }
        const torque = { x: 0, y: 0, z: 0 }

        const impulseStrength = 0.6 * delta
        const torqueStrength = 0.2 * delta

        // Keyboard inputs
        if (forward) {
            impulse.z -= impulseStrength
            torque.x -= torqueStrength
        }
        if (backward) {
            impulse.z += impulseStrength
            torque.x += torqueStrength
        }
        if (left) {
            impulse.x -= impulseStrength
            torque.z += torqueStrength
        }
        if (right) {
            impulse.x += impulseStrength
            torque.z -= torqueStrength
        }

        // Joystick inputs
        if (joystickData.isMoving) {
            impulse.x += joystickData.x * impulseStrength
            impulse.z += joystickData.y * impulseStrength

            torque.z -= joystickData.x * torqueStrength
            torque.x += joystickData.y * torqueStrength
        }

        if (body.current) {
            body.current.applyImpulse(impulse, true)
            body.current.applyTorqueImpulse(torque, true)

            // Camera follow
            const bodyPosition = body.current.translation()
            const cameraPosition = new THREE.Vector3()
            cameraPosition.copy(bodyPosition)
            cameraPosition.z += 8
            cameraPosition.y += 4

            const cameraTarget = new THREE.Vector3()
            cameraTarget.copy(bodyPosition)
            cameraTarget.y += 0.25

            state.camera.position.lerp(cameraPosition, 5 * delta)
            state.camera.lookAt(cameraTarget)

            // Respawn Logic
            if (bodyPosition.y < -5) {
                body.current.setTranslation({ x: 0, y: 2, z: 0 })
                body.current.setLinvel({ x: 0, y: 0, z: 0 })
                body.current.setAngvel({ x: 0, y: 0, z: 0 })
            }
        }
    })


    useEffect(() => {
        if (resetPosition && body.current) {
            body.current.setTranslation({ x: 0, y: 2, z: 0 })
            body.current.setLinvel({ x: 0, y: 0, z: 0 })
            body.current.setAngvel({ x: 0, y: 0, z: 0 })
        }
    }, [resetPosition])

    useEffect(() => {
        if (targetPosition && body.current) {
            body.current.setTranslation({ x: targetPosition[0], y: 2, z: targetPosition[2] })
            body.current.setLinvel({ x: 0, y: 0, z: 0 })
            body.current.setAngvel({ x: 0, y: 0, z: 0 })
        }
    }, [targetPosition])

    const jumpLogic = () => {
        if (body.current) {
            body.current.applyImpulse({ x: 0, y: 0.5, z: 0 }, true) // Simple jump
        }
    }

    useEffect(() => {
        const unsubscribeJump = subscribeKeys(
            (state) => state.jump,
            (value) => {
                if (value) jumpLogic()
            }
        )
        return () => {
            unsubscribeJump()
        }
    }, [])

    return <RigidBody
        ref={body}
        name="player"
        colliders="ball"
        restitution={0.2}
        friction={1}
        linearDamping={0.5}
        angularDamping={0.5}
        position={[0, 1, 0]}
    >
        <mesh castShadow receiveShadow>
            <icosahedronGeometry args={[0.4, 1]} />
            <meshStandardMaterial color="black" wireframe />
        </mesh>
    </RigidBody>
}
