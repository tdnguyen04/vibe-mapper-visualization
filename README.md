# Vibe Mapper (MVP)

3D audio data visualizer built with React Three Fiber. 

Maps song metadata (Energy vs. Valence) to Cartesian coordinates. The Z-axis currently uses entropy distribution to mitigate clustering for incomplete data points. 

Features:
- R3F Canvas with OrbitControls
- Hover states via raycasting
- Mesh scaling based on energy levels