import { createContext, useContext, useState } from 'react'

export const GameContext = createContext()

export const useGame = () => useContext(GameContext)

export const GameProvider = ({ children }) => {
    const [activeItem, setActiveItem] = useState(null)
    const [resetPosition, setResetPosition] = useState(false)

    const [targetPosition, setTargetPosition] = useState(null)
    const [joystickData, setJoystickData] = useState({ x: 0, y: 0, isMoving: false })
    const [jumpPressed, setJumpPressed] = useState(false)

    const triggerJump = () => {
        setJumpPressed(true)
        setTimeout(() => setJumpPressed(false), 100)
    }

    const openDetail = (item) => {
        setActiveItem(item)
    }

    const closeDetail = () => {
        setActiveItem(null)
    }

    const triggerReset = () => {
        setResetPosition(true)
        setTimeout(() => setResetPosition(false), 100)
    }

    const teleport = (position) => {
        setTargetPosition(position)
        setTimeout(() => setTargetPosition(null), 100)
    }

    return (
        <GameContext.Provider value={{
            activeItem,
            openDetail,
            closeDetail,
            resetPosition,
            triggerReset,
            targetPosition,
            teleport,
            joystickData,
            setJoystickData,
            jumpPressed,
            triggerJump
        }}>
            {children}
        </GameContext.Provider>
    )
}
