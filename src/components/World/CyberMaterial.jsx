import * as THREE from 'three'
import { extend } from '@react-three/fiber'
import { shaderMaterial } from '@react-three/drei'

const CyberMaterialImpl = shaderMaterial(
    {
        uTime: 0,
        uResolution: new THREE.Vector2(1, 1),
    },
    // Vertex Shader
    `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
  `,
    // Fragment Shader
    `
  uniform float uTime;
  varying vec2 vUv;

  // Simple noise function
  float noise(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  // Smooth noise for nebula
  float smoothNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = noise(i);
    float b = noise(i + vec2(1.0, 0.0));
    float c = noise(i + vec2(0.0, 1.0));
    float d = noise(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  // Fractal Brownian Motion for rich nebula texture
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
        v += a * smoothNoise(p);
        p *= 2.0;
        a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    
    // Animate coordinates for movement
    vec2 p = uv * 3.0;
    float time = uTime * 0.2;
    
    // Create base nebula colors
    float n1 = fbm(p + time);
    float n2 = fbm(p - time * 0.5 + n1);
    
    // Cyber Colors
    vec3 darkBlue = vec3(0.01, 0.02, 0.08);
    vec3 purple = vec3(0.2, 0.05, 0.4);
    vec3 cyan = vec3(0.0, 0.4, 0.5);
    
    // Mix colors based on noise
    vec3 color = mix(darkBlue, purple, n1);
    color = mix(color, cyan, n2 * 0.5);
    
    // Add pulsing highlights
    float pulse = sin(uTime * 0.5 + n1 * 10.0) * 0.5 + 0.5;
    color += purple * pulse * 0.2;

    // --- Technical Hex-Grid Overlay ---
    vec2 gridUv = uv * vec2(20.0, 10.0);
    vec2 g = abs(fract(gridUv + 0.5) - 0.5);
    float gridLine = smoothstep(0.48, 0.5, max(g.x, g.y));
    
    // Dot pattern at intersections
    float dot = smoothstep(0.1, 0.0, length(fract(gridUv) - 0.5));
    
    // Blend grid into nebula
    color += vec3(0.0, 0.8, 1.0) * gridLine * 0.15;
    color += vec3(0.0, 1.0, 1.0) * dot * 0.2 * pulse;

    // Darken top and bottom for focus
    float vignette = smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.8, uv.y);
    color *= vignette;

    gl_FragColor = vec4(color, 1.0);
  }
  `
)

extend({ CyberMaterialImpl })

export default CyberMaterialImpl
