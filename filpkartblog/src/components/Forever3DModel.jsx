import React, { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Float, useGLTF } from "@react-three/drei";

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
    console.warn("[Forever3DModel] Failed to render 3D GLB model:", error?.message || error);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const GarmentSceneModel = ({ modelPath, tilt = { x: 0, y: 0 }, reducedMotion = false }) => {
  const { scene } = useGLTF(modelPath);
  const groupRef = useRef(null);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    if (!reducedMotion) {
      groupRef.current.rotation.y += delta * 0.38;
      const targetX = (tilt.y || 0) * 0.03;
      const targetZ = -(tilt.x || 0) * 0.02;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.08;
      groupRef.current.rotation.z += (targetZ - groupRef.current.rotation.z) * 0.08;
    }
  });

  return (
    <Float
      speed={reducedMotion ? 0 : 1.6}
      rotationIntensity={reducedMotion ? 0 : 0.2}
      floatIntensity={reducedMotion ? 0 : 0.4}
    >
      <group ref={groupRef} dispose={null}>
        <primitive object={scene} scale={1.35} position={[0, -0.35, 0]} />
      </group>
    </Float>
  );
};

const Fallback25DView = ({ fallbackImage, altText, tilt, onError }) => (
  <div className="relative w-full h-full flex items-center justify-center">
    <div
      key={fallbackImage || altText}
      className="hero-3d-product-wrap relative z-10 w-full h-full flex items-center justify-center"
    >
      <img
        src={fallbackImage}
        alt={altText || "Forever Featured Apparel"}
        style={{
          transform: `rotateY(${(tilt?.x || 0) * 1.1}deg) rotateX(${-(tilt?.y || 0) * 0.9}deg) translateZ(18px)`,
        }}
        className="h-[88%] w-[88%] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out select-none"
        onError={onError}
      />
    </div>
    <div
      className="hero-3d-shadow absolute bottom-3 w-44 h-4 rounded-full bg-black/60 blur-md pointer-events-none"
      aria-hidden="true"
    />
  </div>
);

const Forever3DModel = ({
  modelPath = DEFAULT_MODEL_PATH,
  fallbackImage = "",
  altText = "Forever 3D Clothing",
  tilt = { x: 0, y: 0 },
  onImageError,
}) => {
  const [modelStatus, setModelStatus] = useState("checking"); // "checking" | "ready" | "missing"
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    let active = true;
    const verifyModelExists = async () => {
      try {
        const res = await fetch(modelPath, { method: "HEAD" });
        const contentType = res.headers.get("content-type") || "";
        if (res.ok && !contentType.includes("text/html")) {
          if (active) setModelStatus("ready");
          return;
        }
      } catch {
        // Network or missing file
      }
      console.warn(
        `[Forever3DModel] GLB model not found at "${modelPath}". Place your real .glb clothing model at "public${modelPath}" to enable live Three.js 3D rendering. Showing 2.5D product image fallback.`
      );
      if (active) setModelStatus("missing");
    };

    verifyModelExists();
    return () => {
      active = false;
    };
  }, [modelPath]);

  const fallbackNode = (
    <Fallback25DView
      fallbackImage={fallbackImage}
      altText={altText}
      tilt={tilt}
      onError={onImageError}
    />
  );

  if (modelStatus === "checking") {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-slate-300">
        <div className="w-8 h-8 rounded-full border-2 border-blue-400/40 border-t-blue-400 animate-spin" />
        <span className="text-[11px] font-semibold tracking-wider uppercase">
          Loading 3D Studio...
        </span>
      </div>
    );
  }

  if (modelStatus !== "ready") {
    return fallbackNode;
  }

  return (
    <ModelErrorBoundary fallback={fallbackNode}>
      <div className="w-full h-full relative">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.35, 3.2], fov: 38 }}
          gl={{ antialias: true, alpha: true }}
          style={{ width: "100%", height: "100%" }}
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[4, 6, 4]} intensity={1.35} castShadow />
          <directionalLight position={[-4, 3, -2]} intensity={0.45} color="#60a5fa" />
          <Suspense fallback={null}>
            <Environment preset="studio" />
            <GarmentSceneModel
              modelPath={modelPath}
              tilt={tilt}
              reducedMotion={reducedMotion}
            />
            <ContactShadows
              position={[0, -1.15, 0]}
              opacity={0.45}
              scale={5}
              blur={2.2}
              far={3}
            />
          </Suspense>
        </Canvas>
      </div>
    </ModelErrorBoundary>
  );
};

export default Forever3DModel;
