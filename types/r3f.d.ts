// Extend JSX with @react-three/fiber intrinsic elements so <group>, <mesh>,
// <boxGeometry>, etc. are recognised in Next.js + React 19.
import type { ThreeElements } from "@react-three/fiber";

declare global {
  namespace React {
    namespace JSX {
      interface IntrinsicElements extends ThreeElements {}
    }
  }
}

export {};
