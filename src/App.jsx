import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Html } from "@react-three/drei";
import { useMemo, useState } from "react";
import songs from "./my_refined_songs.json";

const GALAXY_SCALE = 20; // How wide is the universe?
const STAR_SIZE = 0.1; // How big is one star?

function App() {
  const [hoveredNode, setHoveredNode] = useState(null);
  return (
    <>
      <div style={{ width: "100vw", height: "100vh", background: "#000" }}>
        {/* A simple HTML Overlay for the title */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: 20,
            color: "white",
            zIndex: 1,
          }}
        >
          <h1>Vibe Mapper</h1>
          <p>{songs.length} songs loaded</p>
        </div>
        <Canvas camera={{ position: [15, 15, 15], fov: 75 }}>
          {hoveredNode && (
            <Html
              as="div"
              style={{ transform: "translate(-100%, -100%)" }}
              position={hoveredNode["position"]}
            >
              <div style={{ color: "white" }}>
                {hoveredNode["star"]["name"]}
              </div>
            </Html>
          )}
          <Galaxy setHoveredNode={setHoveredNode} />
        </Canvas>
      </div>
    </>
  );
}

function Galaxy({ setHoveredNode }) {
  const starData = useMemo(() => {
    return songs.map((song) => {
      // A. Extract Tags (Fallback to 0.5)
      const e = song.tags?.energy || 0.5;
      const v = song.tags?.valence || 0.5;

      // B. Math: Map 0.0-1.0 to Coordinate Space
      // (Value - 0.5) * Scale centers the axis
      const x = (v - 0.5) * GALAXY_SCALE;
      const y = (e - 0.5) * GALAXY_SCALE;

      // C. Z-AXIS (The Missing Link)
      // TODO: Replace this with (song.year - 2000) * 2 once we have data
      const z = (Math.random() - 0.5) * 10;

      // D. Color Logic
      // High Energy = Hot Pink (#ff0080)
      // Low Energy = Cool Blue (#00bfff)
      // You can write a logic here to mix them later
      const color = e > 0.5 ? "#ff0080" : "#00bfff";

      return { ...song, position: [x, y, z], color };
    });
  }, []);

  const handlePointerOver = (e, star) => {
    e.stopPropagation();
    console.log(e.eventObject.position);
    setHoveredNode({
      position: e.eventObject.position,
      star: star,
    });
    console.log(star);
    document.body.style.cursor = "pointer";
  };

  const handlePointerOut = (e) => {
    setHoveredNode(null);
    document.body.style.cursor = "default";
  };
  return (
    <>
      {/* --- STUDIO LIGHTING --- */}
      {/* Ambient: General softness */}
      <ambientLight intensity={0.4} />
      {/* Point: The "Sun" to make stars shine */}
      <directionalLight position={[5, 5, 5]} intensity={2} />

      {/* --- ENVIRONMENT --- */}
      <Stars
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={1}
      />
      <OrbitControls enableZoom={true} autoRotate={false} />

      {/* --- THE ACTORS (Your Songs) --- */}
      {starData.map((star) => (
        <mesh
          key={star.id}
          position={star.position}
          onPointerOver={(e) => handlePointerOver(e, star)}
          onPointerOut={handlePointerOut}
        >
          {/* DECISION 1: SPHERE GEOMETRY 
               Args: [radius, widthSegments, heightSegments]
               Performance Tip: Keep segments LOW (16 or less) for 600 stars!
            */}
          <sphereGeometry args={[STAR_SIZE, 16, 16]} />

          {/* DECISION 2: STANDARD MATERIAL
               Emissive makes it "glow" even in shadow
            */}
          <meshStandardMaterial
            color={star.color}
            emissive={star.color}
            emissiveIntensity={0.3}
            roughness={0.2}
            metalness={0.2}
          />
        </mesh>
      ))}
    </>
  );
}

export default App;
