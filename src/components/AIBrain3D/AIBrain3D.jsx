import React, { useRef, useMemo, useState, useCallback, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import "./AIBrain3D.scss";

// Check if WebGL is available
const isWebGLAvailable = () => {
  try {
    const canvas = document.createElement("canvas");
    const context =
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    return !!context;
  } catch (e) {
    return false;
  }
};

const PALETTE = ["#38b6ff", "#4ecdc4", "#a78bfa", "#fdcb6e", "#38ef7d", "#74b9ff"];

// ──────────────────────────────────────────────────────────────
// Silicon chip the neural core sits on: dark package, glowing edge,
// a raised die with circuit traces, and gold contact pins.
// ──────────────────────────────────────────────────────────────
const ChipBase = () => {
  const half = 1.7;

  const edges = useMemo(
    () => new THREE.EdgesGeometry(new THREE.BoxGeometry(3.42, 0.24, 3.42)),
    []
  );

  // Circuit traces etched on the die: concentric rings + radial spokes.
  const traceGeo = useMemo(() => {
    const pos = [];
    const seg = (ax, az, bx, bz) => pos.push(ax, 0, az, bx, 0, bz);
    [0.45, 0.8, 1.15].forEach((h) => {
      seg(-h, -h, h, -h);
      seg(h, -h, h, h);
      seg(h, h, -h, h);
      seg(-h, h, -h, -h);
    });
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      seg(Math.cos(a) * 0.28, Math.sin(a) * 0.28, Math.cos(a) * 1.45, Math.sin(a) * 1.45);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    return g;
  }, []);

  // Gold pins around the four edges.
  const pins = useMemo(() => {
    const arr = [];
    const n = 9;
    const edge = 1.6;
    for (let i = 0; i < n; i++) {
      const f = -edge + (i + 0.5) * ((2 * edge) / n);
      arr.push({ pos: [f, 0, half + 0.06], dims: [0.13, 0.05, 0.16] });
      arr.push({ pos: [f, 0, -half - 0.06], dims: [0.13, 0.05, 0.16] });
      arr.push({ pos: [half + 0.06, 0, f], dims: [0.16, 0.05, 0.13] });
      arr.push({ pos: [-half - 0.06, 0, f], dims: [0.16, 0.05, 0.13] });
    }
    return arr;
  }, []);

  const traceRef = useRef();
  useFrame(({ clock }) => {
    if (traceRef.current) {
      traceRef.current.opacity = 0.35 + 0.2 * Math.sin(clock.getElapsedTime() * 1.5);
    }
  });

  return (
    <group position={[0, -1.2, 0]}>
      {/* package */}
      <mesh>
        <boxGeometry args={[3.4, 0.22, 3.4]} />
        <meshStandardMaterial color="#0a121c" metalness={0.85} roughness={0.45} />
      </mesh>

      {/* glowing edge outline */}
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#39e0ff" transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {/* raised die */}
      <mesh position={[0, 0.13, 0]}>
        <boxGeometry args={[2.7, 0.04, 2.7]} />
        <meshStandardMaterial color="#0e2034" emissive="#0b3b66" emissiveIntensity={0.55} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* circuit traces on the die */}
      <lineSegments geometry={traceGeo} position={[0, 0.16, 0]}>
        <lineBasicMaterial ref={traceRef} color="#46e6ff" transparent opacity={0.45} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {/* gold pins */}
      {pins.map((p, i) => (
        <mesh key={i} position={p.pos}>
          <boxGeometry args={p.dims} />
          <meshStandardMaterial color="#ffce7a" emissive="#ff9f1c" emissiveIntensity={0.45} metalness={0.9} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
};

// ──────────────────────────────────────────────────────────────
// The neural core: a brain-shaped cloud of glowing colored nodes
// wired together with pulsing synapse lines, rising from the chip.
// ──────────────────────────────────────────────────────────────
const NeuralCore = ({ nodeCount = 54 }) => {
  const nodeRefs = useRef([]);
  const lineMatRef = useRef();

  const { nodes, lineGeo } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      // bias toward the upper hemisphere so it domes above the chip
      const yBias = Math.random();
      const phi = Math.acos(THREE.MathUtils.lerp(1, -0.35, yBias));
      const r = 0.85 + Math.random() * 0.4;
      let x = r * Math.sin(phi) * Math.cos(theta) * 1.35;
      const y = r * Math.cos(phi) * 0.95 + 0.2;
      const z = r * Math.sin(phi) * Math.sin(theta) * 1.05;
      // gentle central crease -> two lobes (brain-like)
      x += Math.sign(x || 1) * 0.14;
      pts.push(new THREE.Vector3(x, y, z));
    }

    // connect each node to its 2 nearest neighbors
    const linePos = [];
    for (let i = 0; i < pts.length; i++) {
      const dists = pts
        .map((p, j) => ({ j, d: pts[i].distanceTo(p) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      dists.forEach(({ j }) => {
        linePos.push(pts[i].x, pts[i].y, pts[i].z, pts[j].x, pts[j].y, pts[j].z);
      });
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePos, 3));

    const nodes = pts.map((p, i) => ({
      pos: p,
      color: PALETTE[i % PALETTE.length],
      phase: Math.random() * Math.PI * 2,
    }));
    return { nodes, lineGeo };
  }, [nodeCount]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    nodeRefs.current.forEach((m, i) => {
      if (!m) return;
      m.scale.setScalar(0.8 + 0.3 * Math.sin(t * 2 + (nodes[i]?.phase || 0)));
    });
    if (lineMatRef.current) {
      lineMatRef.current.opacity = 0.22 + 0.12 * Math.sin(t * 1.8);
    }
  });

  return (
    <group>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial
          ref={lineMatRef}
          color="#6fe6ff"
          transparent
          opacity={0.28}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {nodes.map((n, i) => (
        <mesh key={i} position={n.pos} ref={(el) => (nodeRefs.current[i] = el)}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial
            color={n.color}
            emissive={n.color}
            emissiveIntensity={1.3}
            metalness={0.3}
            roughness={0.3}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
};

// Pulsing compute core at the heart of the neural cloud.
const ComputeCore = () => {
  const ref = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (!ref.current) return;
    ref.current.scale.setScalar(0.85 + 0.12 * Math.sin(t * 2.2));
    ref.current.rotation.y = t * 0.4;
    ref.current.rotation.x = t * 0.22;
  });
  return (
    <mesh ref={ref} position={[0, 0.55, 0]}>
      <icosahedronGeometry args={[0.34, 1]} />
      <meshStandardMaterial
        color="#ffffff"
        emissive="#37c6ff"
        emissiveIntensity={1.7}
        metalness={0.4}
        roughness={0.15}
        toneMapped={false}
      />
    </mesh>
  );
};

// Faint static synapse dust for depth (no rotation).
const NeuralDust = () => {
  const geo = useMemo(() => {
    const n = 200;
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const r = 2.2 + Math.random() * 2.4;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(ph) * Math.cos(th);
      p[i * 3 + 1] = r * Math.cos(ph) * 0.7 + 0.2;
      p[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
    return g;
  }, []);
  return (
    <points geometry={geo}>
      <pointsMaterial
        size={0.022}
        color="#9bdcff"
        transparent
        opacity={0.45}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// ──────────────────────────────────────────────────────────────
// Main component: drag-to-rotate, frameloop pausing, WebGL fallback
// ──────────────────────────────────────────────────────────────
const AIBrain3D = () => {
  const dragState = useRef({ dragging: false, x: 0, y: 0, vx: 0, vy: 0, id: null });
  const assemblyRef = useRef();
  const containerRef = useRef(null);

  const onPointerDown = useCallback((e) => {
    e.stopPropagation();
    try { e.target.setPointerCapture?.(e.pointerId); } catch (_) {}
    dragState.current.dragging = true;
    dragState.current.id = e.pointerId;
    dragState.current.x = e.clientX;
    dragState.current.y = e.clientY;
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!dragState.current.dragging) return;
    const rect = containerRef.current?.getBoundingClientRect?.() || { width: 1, height: 1 };
    const dx = (e.clientX - dragState.current.x) / Math.max(1, rect.width);
    const dy = (e.clientY - dragState.current.y) / Math.max(1, rect.height);
    dragState.current.x = e.clientX;
    dragState.current.y = e.clientY;
    dragState.current.vx = dx * 12.0;
    dragState.current.vy = dy * 12.0;
  }, []);

  const onPointerUp = useCallback(() => {
    dragState.current.dragging = false;
    dragState.current.id = null;
  }, []);

  // Slow auto-rotation + inertial drag applied to the whole assembly.
  const RotationController = () => {
    useFrame(() => {
      if (!assemblyRef.current) return;
      const s = dragState.current;
      assemblyRef.current.rotation.y += s.vx * 0.06 + 0.0022;
      assemblyRef.current.rotation.x = THREE.MathUtils.clamp(
        assemblyRef.current.rotation.x + s.vy * 0.06,
        -0.6,
        0.5
      );
      s.vx *= 0.9;
      s.vy *= 0.9;
    });
    return null;
  };

  const [webGLSupported, setWebGLSupported] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setWebGLSupported(false);
      console.warn("WebGL is not supported in this browser");
    }
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webGLSupported || hasError) {
    return (
      <div className="ai-brain-container ai-brain-fallback">
        <div className="brain-fallback-content">
          <div className="fallback-icon">🧠</div>
          <p>3D visualization unavailable</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="ai-brain-container"
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <Canvas
        camera={{ position: [0, 0.4, 7.4], fov: 50 }}
        frameloop={tabHidden || offscreen ? "never" : "always"}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          failIfMajorPerformanceCaveat: false,
        }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
        onError={(error) => {
          console.error("Canvas error:", error);
          setHasError(true);
        }}
      >
        <ambientLight intensity={0.55} />
        <pointLight position={[5, 7, 6]} intensity={1.0} color="#38b6ff" />
        <pointLight position={[-6, 2, -4]} intensity={0.7} color="#a78bfa" />
        <pointLight position={[0, -3, 5]} intensity={0.5} color="#4ecdc4" />

        <NeuralDust />

        {/* fixed tilt so the chip reads at an angle */}
        <group rotation={[-0.22, 0, 0]}>
          <group ref={assemblyRef}>
            <ChipBase />
            <NeuralCore />
            <ComputeCore />
          </group>
        </group>

        <RotationController />
      </Canvas>
    </div>
  );
};

export default AIBrain3D;
