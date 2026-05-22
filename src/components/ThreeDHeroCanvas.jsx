import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeDHeroCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 6;

    // Renderer with antialiasing and transparency
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // --- 3D Objects Setup ---
    // Beautiful detailed Torus Knot (futuristic cyber construct)
    const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 120, 16);
    
    // Core material: Wireframe with glowing color
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.85
    });

    // Mesh overlay for depth
    const mesh = new THREE.Mesh(geometry, wireframeMaterial);
    scene.add(mesh);

    // Add secondary outer wireframe for a dual-layered glow effect
    const outerGeometry = new THREE.TorusKnotGeometry(1.22, 0.36, 120, 16);
    const outerMaterial = new THREE.MeshBasicMaterial({
      color: 0xbd00ff,
      wireframe: true,
      transparent: true,
      opacity: 0.25
    });
    const outerMesh = new THREE.Mesh(outerGeometry, outerMaterial);
    scene.add(outerMesh);

    // --- Lights Setup ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x0072ff, 2, 20);
    blueLight.position.set(5, 5, 5);
    scene.add(blueLight);

    const purpleLight = new THREE.PointLight(0xbd00ff, 2, 20);
    purpleLight.position.set(-5, -5, 5);
    scene.add(purpleLight);

    // --- Interaction Physics ---
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onMouseMove = (e) => {
      mouseX = (e.clientX - windowHalfX) * 0.002;
      mouseY = (e.clientY - windowHalfY) * 0.002;
    };

    window.addEventListener('mousemove', onMouseMove);

    // --- Resize handler ---
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // --- Render Loop ---
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Autonomous rotation
      mesh.rotation.y = elapsedTime * 0.15;
      mesh.rotation.x = elapsedTime * 0.08;
      
      outerMesh.rotation.y = elapsedTime * 0.15;
      outerMesh.rotation.x = elapsedTime * 0.08;
      
      // Interpolate towards mouse coordinates for physics lag effect
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      mesh.rotation.y += targetX * 0.8;
      mesh.rotation.x += targetY * 0.8;

      outerMesh.rotation.y += targetX * 0.8;
      outerMesh.rotation.x += targetY * 0.8;

      // Subtle float up and down
      mesh.position.y = Math.sin(elapsedTime) * 0.15;
      outerMesh.position.y = Math.sin(elapsedTime) * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // --- Cleanup ---
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);

      if (container && renderer.domElement.parentNode) {
        container.removeChild(renderer.domElement);
      }

      geometry.dispose();
      wireframeMaterial.dispose();
      outerGeometry.dispose();
      outerMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[350px] md:h-[500px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
    >
      {/* Decorative Cybernetic Ring around the 3D canvas */}
      <div className="absolute w-[280px] h-[280px] md:w-[380px] md:h-[380px] border border-cyber-neonCyan/10 rounded-full animate-spin-slow pointer-events-none"></div>
      <div className="absolute w-[240px] h-[240px] md:w-[320px] md:h-[320px] border border-dashed border-cyber-neonPurple/15 rounded-full animate-[spin_24s_linear_infinite_reverse] pointer-events-none"></div>
    </div>
  );
}
