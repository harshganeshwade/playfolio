import { useRef, useState, useEffect } from 'react'
import { useGame } from '../../context/GameContext'

export default function Joystick() {
    const { setJoystickData } = useGame()
    const joystickBaseRef = useRef(null)
    const [dragging, setDragging] = useState(false)
    const [stickPosition, setStickPosition] = useState({ x: 0, y: 0 })

    const handleStart = (e) => {
        setDragging(true)
        handleMove(e)
    }

    const handleMove = (e) => {
        if (!dragging && e.type !== 'touchstart') return

        const touch = e.touches ? e.touches[0] : e
        const base = joystickBaseRef.current
        if (!base) return

        const rect = base.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2

        const deltaX = touch.clientX - centerX
        const deltaY = touch.clientY - centerY

        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
        const maxDistance = rect.width / 2

        let moveX = deltaX
        let moveY = deltaY

        if (distance > maxDistance) {
            const ratio = maxDistance / distance
            moveX *= ratio
            moveY *= ratio
        }

        setStickPosition({ x: moveX, y: moveY })

        // Normalize values for game logic (-1 to 1)
        setJoystickData({
            x: moveX / maxDistance,
            y: moveY / maxDistance,
            isMoving: true
        })
    }

    const handleEnd = () => {
        setDragging(false)
        setStickPosition({ x: 0, y: 0 })
        setJoystickData({ x: 0, y: 0, isMoving: false })
    }

    useEffect(() => {
        const handleGlobalTouchMove = (e) => {
            if (dragging) {
                e.preventDefault()
                handleMove(e)
            }
        }

        const handleGlobalTouchEnd = () => {
            if (dragging) {
                handleEnd()
            }
        }

        window.addEventListener('touchmove', handleGlobalTouchMove, { passive: false })
        window.addEventListener('touchend', handleGlobalTouchEnd)

        return () => {
            window.removeEventListener('touchmove', handleGlobalTouchMove)
            window.removeEventListener('touchend', handleGlobalTouchEnd)
        }
    }, [dragging])

    return (
        <div className="joystick-container">
            <div
                ref={joystickBaseRef}
                className="joystick-base"
                onTouchStart={handleStart}
            >
                <div
                    className="joystick-handle"
                    style={{
                        transform: `translate(${stickPosition.x}px, ${stickPosition.y}px)`
                    }}
                />
            </div>
        </div>
    )
}
