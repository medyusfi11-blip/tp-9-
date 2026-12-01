// src/components/Football3D.jsx
import { useEffect, useRef } from "react";
import * as THREE from "three";

const Football3D = ({ size = 140 }) => {
  const containerRef = useRef(null);
  const stateRef = useRef({ targetX: 0, targetY: 0, rotX: 0, rotY: 0, auto: 0, float: 0, visible: true });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || size;
    const height = container.clientHeight || size;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 3.6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // texture
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 512;
    texCanvas.height = 256;
    const ctx = texCanvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, texCanvas.width, texCanvas.height);

    const pentagon = (cx, cy, r) => {
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const x = cx + r * Math.cos(a);
        const y = cy + r * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = "#111111";
      ctx.fill();
    };

    const phi = (1 + Math.sqrt(5)) / 2;
    const verts = [
      [0, 1, phi], [0, 1, -phi], [0, -1, phi], [0, -1, -phi],
      [1, phi, 0], [1, -phi, 0], [-1, phi, 0], [-1, -phi, 0],
      [phi, 0, 1], [phi, 0, -1], [-phi, 0, 1], [-phi, 0, -1],
    ];
    verts.forEach(([x, y, z]) => {
      const len = Math.sqrt(x * x + y * y + z * z);
      const nx = x / len, ny = y / len, nz = z / len;
      const theta = Math.atan2(nz, nx);
      const ph = Math.acos(Math.max(-1, Math.min(1, ny)));
      const u = (theta + Math.PI) / (2 * Math.PI);
      const v = ph / Math.PI;
      pentagon(u * texCanvas.width, v * texCanvas.height, 22);
    });

    const texture = new THREE.CanvasTexture(texCanvas);

    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.4, metalness: 0.05 });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    const dir = new THREE.DirectionalLight(0xffffff, 0.8);
    dir.position.set(2, 3, 4);
    scene.add(dir);
    const emerald = new THREE.PointLight(0x10b981, 0.7, 8);
    emerald.position.set(-2, -1, 2);
    scene.add(emerald);

    const st = stateRef.current;

    const onMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      // limit tilt to ~6 degrees (0.1 rad)
      st.targetY = Math.max(-0.1, Math.min(0.1, x * 0.2));
      st.targetX = Math.max(-0.1, Math.min(0.1, -y * 0.2));
    };
    const onMouseLeave = () => {
      st.targetX = 0;
      st.targetY = 0;
    };
    container.addEventListener("mousemove", onMouseMove);
    container.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const onVisibility = () => {
      st.visible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    let raf;
    let last = performance.now();
    const animate = (now) => {
      raf = requestAnimationFrame(animate);
      if (!st.visible) return;
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!reduced) {
        st.rotX += (st.targetX - st.rotX) * 0.05;
        st.rotY += (st.targetY - st.rotY) * 0.05;
        st.auto += delta * 0.25;
        st.float += delta * 1.0;
        sphere.rotation.x = st.rotX;
        sphere.rotation.y = st.auto + st.rotY;
        sphere.position.y = Math.sin(st.float) * 0.03;
      } else {
        sphere.rotation.y += delta * 0.1;
      }
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      container.removeEventListener("mousemove", onMouseMove);
      container.removeEventListener("mouseleave", onMouseLeave);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      texture.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, [size]);

  return <div ref={containerRef} className="football-3d-canvas" aria-hidden="true" style={{ width: size, height: size }} />;
};

export default Football3D;
