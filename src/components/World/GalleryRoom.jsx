import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody } from '@react-three/rapier'
import { Text, Html } from '@react-three/drei'
import { useGame } from '../../context/GameContext'
import ArtFrame from './ArtFrame'
import './CyberMaterial'

const CyberWall = ({ position, rotation, args }) => {
    const matRef = useRef()
    useFrame((state) => {
        if (matRef.current) matRef.current.uTime = state.clock.elapsedTime
    })
    return (
        <mesh position={position} rotation={rotation} receiveShadow>
            <boxGeometry args={args} />
            <cyberMaterialImpl ref={matRef} transparent />
        </mesh>
    )
}

const SocialButton = ({ icon, url, label }) => (
    <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-[#00e5ff]/20 border border-white/20 hover:border-[#00e5ff] transition-all group pointer-events-auto"
        title={label}
    >
        <span className="text-white group-hover:text-[#00e5ff] transition-colors scale-75">
            {icon}
        </span>
    </a>
)

const Overview = () => {
    const { openDetail, activeItem } = useGame()
    const handleEnter = ({ other }) => {
        if (other.rigidBodyObject.name === "player") {
            openDetail({
                title: 'Overview',
                content: `Computer Science Engineering student with hands-on experience in cybersecurity, IDS/IPS systems, biometric authentication, and secure software development.\n\nTARGET: PORTFOLIO_V2\nUSER: GUEST\nSYSTEM STATUS: ONLINE`,
                type: 'resume'
            })
        }
    }

    return (
        <group position={[-5, 3, -8.9]}>
            <Text fontSize={0.6} color="white" anchorY="bottom">
                HARSH GANESHWADE
            </Text>
            <Text position={[0, -0.4, 0]} fontSize={0.15} color="#00e5ff" anchorY="top" maxWidth={6} textAlign="left">
                OVERVIEW
                {'\n\n'}
                Computer Science Engineering student with hands-on experience in cybersecurity, IDS/IPS systems, biometric authentication, and secure software development.
            </Text>

            {/* Social Links - Hidden when modal is open to prevent overlap */}
            {!activeItem && (
                <Html position={[0, -1.8, 0.1]} center transform distanceFactor={5}>
                    <div className="flex gap-4 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                        <SocialButton
                            label="Instagram"
                            url="https://www.instagram.com/harry_80.08"
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>}
                        />
                        <SocialButton
                            label="GitHub"
                            url="https://github.com/harshganeshwade"
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>}
                        />
                        <SocialButton
                            label="LinkedIn"
                            url="https://www.linkedin.com/in/harsh-ganeshwade"
                            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>}
                        />
                    </div>
                </Html>
            )}

            {/* Trigger Zone for Overview */}
            <RigidBody type="fixed" sensor onIntersectionEnter={handleEnter}>
                <mesh position={[0, -2.5, 2]} visible={false}>
                    <cylinderGeometry args={[2, 2, 2]} />
                </mesh>
            </RigidBody>
        </group>
    )
}

export default function GalleryRoom() {
    return <>
        {/* Floor */}
        <RigidBody type="fixed" friction={2}>
            <mesh position={[0, -0.1, 0]} receiveShadow>
                <boxGeometry args={[20, 0.2, 20]} />
                <meshStandardMaterial color="#f0f0f0" />
            </mesh>
        </RigidBody>

        {/* Walls */}
        <RigidBody type="fixed">
            {/* Back Wall */}
            <CyberWall position={[0, 2.5, -10]} args={[22, 5, 2]} />

            {/* Overview Text */}
            <Overview />

            {/* Project Experience */}
            <ArtFrame
                position={[5, 2.5, -8.9]}
                title="Project Experience"
                color="text"
                number={`• Biometric Suite (Python, AI)\n• IDS/IPS System (Network Sec)\n• Cashvion (Next.js App)\n• Key Logger (Python)\n• Portfolio Website`}
            />

            {/* Left Wall */}
            <CyberWall position={[-10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} args={[22, 5, 2]} />

            {/* Left Wall Frames */}
            <ArtFrame
                position={[-8.9, 2.5, -5]}
                rotation={[0, Math.PI / 2, 0]}
                title="Competencies"
                color="text"
                number={`• Cybersecurity & Network Security\n• Biometric Authentication\n• Secure System Dev\n• Full-Stack Web Dev\n• Database Design`}
            />
            <ArtFrame
                position={[-8.9, 2.5, 0]}
                rotation={[0, Math.PI / 2, 0]}
                title="Certifications"
                color="text"
                number={`• Cyber Security Internship (Sunbeam)\n• Learn Prompting Certificate\n• Mindspark 23 (COEP)\n• Best Idea Presentation (DKTE)`}
            />
            <ArtFrame
                position={[-8.9, 2.5, 5]}
                rotation={[0, Math.PI / 2, 0]}
                title="Education"
                color="text"
                number={`B.Tech – CSE\nShivaji University Kolhapur\nNov 2022 – 2027\nPursuing`}
            />

            {/* Right Wall */}
            <CyberWall position={[10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]} args={[22, 5, 2]} />

            {/* Right Wall Frames */}
            <ArtFrame
                position={[8.9, 2.5, -5]}
                rotation={[0, -Math.PI / 2, 0]}
                title="Achievements"
                color="text"
                number={`• Solved 30 leetcode problems\n• Published Book: Latte Love\n• Patent: Biometric Suite (Jan 2026)`}
            />
            <ArtFrame
                position={[8.9, 2.5, 0]}
                rotation={[0, -Math.PI / 2, 0]}
                title="Professional Exp"
                color="text"
                number={`Cyber Security Engineer Intern\nSunbeam Infotech\nDec 2025 – Jan 2026\n\n• Worked on IDS/IPS Systems\n• Analyzed network traffic`}
            />
            <ArtFrame
                position={[8.9, 2.5, 5]}
                rotation={[0, -Math.PI / 2, 0]}
                title="Tech Proficiency"
                color="text"
                number={`Tools: VSCode, Docker, Jupyter\nLangs: Python, Java, C++, JS\nDB: MySQL, MongoDB\nOS: Linux, Kali, Windows\nFrameworks: OpenCV, Spring Boot`}
            />

            {/* Front Wall - INVISIBLE */}
            <mesh position={[0, 2.5, 10]} receiveShadow visible={false}>
                <boxGeometry args={[22, 5, 2]} />
                <meshStandardMaterial color="#ffffff" />
            </mesh>
        </RigidBody>

        {/* Ceiling */}
        <RigidBody type="fixed">
            <mesh position={[0, 5.1, 0]} receiveShadow>
                <boxGeometry args={[20, 0.2, 20]} />
                <meshStandardMaterial color="#f0f0f0" />
            </mesh>
        </RigidBody>

        {/* Skylights */}
        <group position={[0, 4.9, 0]}>
            <mesh position={[0, 0, -3]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[4, 4]} />
                <meshBasicMaterial color="#00abff" opacity={0.3} transparent side={2} />
            </mesh>
            <mesh position={[0, 0, 3]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[4, 4]} />
                <meshBasicMaterial color="#00abff" opacity={0.3} transparent side={2} />
            </mesh>
        </group>
    </>
}
