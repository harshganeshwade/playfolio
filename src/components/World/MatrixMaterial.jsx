import * as THREE from 'three'
import { extend } from '@react-three/fiber'
import { shaderMaterial } from '@react-three/drei'

const MatrixMaterialImpl = shaderMaterial(
  {
    uTime: 0,
    uResolution: new THREE.Vector2(),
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
  uniform vec2 uResolution;
  varying vec2 vUv;

  float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
  }

  void main() {
    // Scale UVs for higher density
    vec2 grid = vUv * vec2(40.0, 10.0);
    
    // Column-wise offset
    float colId = floor(grid.x);
    float speed = 1.0 + random(vec2(colId, 0.0)) * 2.0;
    float timeOffset = uTime * speed + random(vec2(colId, 1.0)) * 10.0;
    
    // Falling animation
    float y = mod(grid.y + timeOffset, 12.0);
    
    // Brightness decay for the "tail"
    float brightness = 0.0;
    if (y < 2.0) {
        brightness = y / 2.0;
    }
    
    // Subdued Matrix Green Color (Darker for readability)
    vec3 color = vec3(0.0, 0.6, 0.0) * brightness;
    
    // Add glowing "head" of the drop
    if (y > 1.8 && y < 2.0) {
        color = vec3(0.8, 1.0, 0.8) * brightness;
    }

    // Flicker/Randomness
    float flicker = step(0.95, random(vec2(colId, floor(grid.y + timeOffset))));
    color += vec3(0.1, 0.3, 0.1) * flicker * brightness;

    gl_FragColor = vec4(color, 1.0);
  }
  `
)

extend({ MatrixMaterialImpl })

export default MatrixMaterialImpl
