import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

const DEFAULT_MODEL_PATH = "/models/forever-hoodie.glb";

class ModelErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    console.warn("[Forever3DModel] GLB render error, switching to procedural 3D placeholder:", error?.message || error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Loads a real .glb/.gltf garment model via drei's useGLTF.
 */
const RealGLBGarment = ({ modelPath, tilt = { x: 0, y: 0 }, reducedMotion = false }) => {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef(null);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y += delta * 0.4;
    const targetX = (tilt?.y || 0) * 0.03;
    const targetZ = -(tilt?.x || 0) * 0.02;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.08;
    groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.08;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.5}
      rotationIntensity={reducedMotion ? 0 : 0.18}
      floatIntensity={reducedMotion ? 0 : 0.35}
    >
      <group ref={groupRef} dispose={null}>
        <primitive object={scene} scale={1.35} position={[0, -0.35, 0]} />
      </group>
    </Float>
  );
};

/**
 * Procedural 3D garment placeholder (sculpted extruded tee/hoodie silhouette).
 * Clearly labelled as a procedural placeholder until a real .glb is supplied.
 */
const ProceduralGarment = ({ color = "#2563eb", tilt = { x: 0, y: 0 }, reducedMotion = false }) => {
  const groupRef = useRef(null);

  const { torsoGeo, pocketGeo } = useMemo(() => {
    const shape = new THREE.Shape();
    // Bottom hem left to right
    shape.moveTo(-0.56, -0.78);
    shape.lineTo(0.56, -0.78);
    shape.quadraticCurveTo(0.6, -0.78, 0.58, -0.7);
    // Right torso side up to underarm
    shape.lineTo(0.56, 0.12);
    // Right sleeve
    shape.lineTo(0.98, -0.14);
    shape.quadraticCurveTo(1.06, -0.18, 1.02, -0.06);
    shape.lineTo(0.82, 0.46);
    shape.quadraticCurveTo(0.75, 0.62, 0.56, 0.68);
    // Right shoulder to neck
    shape.lineTo(0.24, 0.76);
    // Crew neck curve
    shape.quadraticCurveTo(0, 0.52, -0.24, 0.76);
    // Left shoulder
    shape.lineTo(-0.56, 0.68);
    shape.quadraticCurveTo(-0.75, 0.62, -0.82, 0.46);
    // Left sleeve
    shape.lineTo(-1.02, -0.06);
    shape.quadraticCurveTo(-1.06, -0.18, -0.98, -0.14);
    shape.lineTo(-0.56, 0.12);
    // Left torso side down to hem
    shape.lineTo(-0.58, -0.7);
    shape.quadraticCurveTo(-0.6, -0.78, -0.56, -0.78);

    const extrudedTorso = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 5,
      curveSegments: 24,
    });
    extrudedTorso.center();

    // Subtle front kangaroo-style pocket detail
    const pShape = new THREE.Shape();
    pShape.moveTo(-0.32, -0.2);
    pShape.lineTo(0.32, -0.2);
    pShape.lineTo(0.34, 0.04);
    pShape.lineTo(0.22, 0.14);
    pShape.lineTo(-0.22, 0.14);
    pShape.lineTo(-0.34, 0.04);
    pShape.closePath();

    const extrudedPocket = new THREE.ExtrudeGeometry(pShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 3,
    });
    extrudedPocket.center();

    return { torsoGeo: extrudedTorso, pocketGeo: extrudedPocket };
  }, []);

  useEffect(() => {
    return () => {
      torsoGeo.dispose();
      pocketGeo.dispose();
    };
  }, [torsoGeo, pocketGeo]);

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y += delta * 0.42;
    const targetX = (tilt?.y || 0) * 0.035;
    const targetZ = -(tilt?.x || 0) * 0.02;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.08;
    groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.08;
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.7}
      rotationIntensity={reducedMotion ? 0 : 0.22}
      floatIntensity={reducedMotion ? 0 : 0.4}
    >
      <group ref={groupRef} scale={1.15} position={[0, 0.02, 0]}>
        {/* Main garment body */}
        <mesh geometry={torsoGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={color}
            roughness={0.78}
            metalness={0.08}
          />
        </mesh>

        {/* Ribbed bottom hem */}
        <mesh position={[0, -0.78, 0]} castShadow>
          <boxGeometry args={[1.14, 0.1, 0.44]} />
          <meshStandardMaterial color="#0f172a" roughness={0.9} metalness={0.04} />
        </mesh>

        {/* Ribbed collar band */}
        <mesh position={[0, 0.66, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.25, 0.055, 16, 40, Math.PI * 1.15]} />
          <meshStandardMaterial color="#0f172a" roughness={0.88} metalness={0.05} />
        </mesh>

        {/* Front pocket detail */}
        <mesh geometry={pocketGeo} position={[0, -0.34, 0.21]} castShadow>
          <meshStandardMaterial color={color} roughness={0.84} metalness={0.05} />
        </mesh>

        {/* Subtle amber brand emblem */}
        <mesh position={[0.24, 0.28, 0.23]}>
          <boxGeometry args={[0.14, 0.045, 0.02]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.35} metalness={0.55} />
        </mesh>
      </group>
    </Float>
  );
};

const Forever3DModel = ({
  modelPath = DEFAULT_MODEL_PATH,
  color = "#2563eb",
  tilt = { x: 0, y: 0 },
  interactive = true,
  className = "",
}) => {
  const [status, setStatus] = useState("checking"); // "checking" | "glb" | "procedural"
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    let active = true;
    const checkModel = async () => {
      if (!modelPath) {
        if (active) setStatus("procedural");
        return;
      }
      try {
        const res = await fetch(modelPath, { method: "HEAD" });
        const contentType = res.headers.get("content-type") || "";
        if (res.ok && !contentType.includes("text/html")) {
          if (active) setStatus("glb");
          return;
        }
      } catch {
        // Missing file or offline
      }
      if (active) setStatus("procedural");
    };

    checkModel();
    return () => {
      active = false;
    };
  }, [modelPath]);

  const proceduralScene = (
    <ProceduralGarment
      color={color}
      tilt={tilt}
      reducedMotion={reducedMotion}
    />
  );

  return (
    <div className={`relative w-full h-full overflow-hidden ${className}`}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.15, 3.6], fov: 38 }}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 5]} intensity={1.35} castShadow />
        <directionalLight position={[-4, 2, -3]} intensity={0.45} color="#60a5fa" />

        <Suspense fallback={null}>
          <Environment preset="studio" />
          {status === "glb" ? (
            <ModelErrorBoundary fallback={proceduralScene}>
              <RealGLBGarment
                modelPath={modelPath}
                tilt={tilt}
                reducedMotion={reducedMotion}
              />
            </ModelErrorBoundary>
          ) : (
            proceduralScene
          )}
          <ContactShadows
            position={[0, -1.12, 0]}
            opacity={0.48}
            scale={5}
            blur={2.1}
            far={3}
          />
        </Suspense>

        {interactive && (
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.75}
            enableDamping
            dampingFactor={0.08}
          />
        )}
      </Canvas>

      {/* Transparent label distinguishing procedural placeholder from real GLB */}
      <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-950/75 border border-white/15 px-3 py-1 text-[10px] font-bold tracking-wide text-slate-100 backdrop-blur-md">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              status === "glb" ? "bg-emerald-400" : "bg-amber-400"
            }`}
          />
          {status === "glb"
            ? "Interactive 3D GLB Model · Drag to rotate"
            : "3D Procedural Placeholder · Drag to rotate"}
        </span>
      </div>
    </div>
  );
};

export default Forever3DModel;
