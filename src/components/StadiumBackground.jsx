// src/components/StadiumBackground.jsx
import { useEffect, useRef } from "react";
import * as THREE from "three";

const StadiumBackground = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth;
    const height = container.clientHeight;
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x020617, 4, 12);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // football texture
    const texCanvas = document.createElement("canvas");
    texCanvas.width = 512; texCanvas.height = 256;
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
    const verts = [[0,1,phi],[0,1,-phi],[0,-1,phi],[0,-1,-phi],[1,phi,0],[1,-phi,0],[-1,phi,0],[-1,-phi,0],[phi,0,1],[phi,0,-1],[-phi,0,1],[-phi,0,-1]];
    verts.forEach(([x,y,z]) => {
      const len = Math.sqrt(x*x+y*y+z*z);
      const nx=x/len, ny=y/len, nz=z/len;
      const theta = Math.atan2(nz, nx);
      const ph = Math.acos(Math.max(-1, Math.min(1, ny)));
      pentagon((theta+Math.PI)/(2*Math.PI)*texCanvas.width, (ph/Math.PI)*texCanvas.height, 22);
    });
    const texture = new THREE.CanvasTexture(texCanvas);

    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(1.1, 48, 48),
      new THREE.MeshStandardMaterial({ map: texture, roughness: 0.35, metalness: 0.1 })
    );
    ball.position.set(0, 0.6, 0);
    scene.add(ball);

    // lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.4));
    const spot = new THREE.SpotLight(0x10b981, 2, 20, Math.PI / 6, 0.4);
    spot.position.set(3, 6, 4);
    scene.add(spot);
    const dir = new THREE.DirectionalLight(0xffffff, 0.7);
    dir.position.set(-4, 5, 3);
    scene.add(dir);

    // particles
    const pCount = 400;
    const positions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      positions[i*3] = (Math.random() - 0.5) * 12;
      positions[i*3+1] = (Math.random() - 0.5) * 8;
      positions[i*3+2] = (Math.random() - 0.5) * 12;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({ color: 0x34d399, size: 0.03, transparent: true, opacity: 0.6 });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const st = { auto: 0, float: 0, visible: true };
    const onVis = () => { st.visible = !document.hidden; };
    document.addEventListener("visibilitychange", onVis);

    let raf, last = performance.now();
    const animate = (now) => {
      raf = requestAnimationFrame(animate);
      if (!st.visible || reduced) {
        if (reduced) { ball.rotation.y += 0.001; }
        renderer.render(scene, camera);
        return;
      }
      const delta = Math.min((now - last) / 1000, 0.05);
      last = now;
      st.auto += delta * 0.25;
      st.float += delta * 1.0;
      ball.rotation.y = st.auto;
      ball.rotation.x = Math.sin(st.float * 0.3) * 0.1;
      ball.position.y = 0.6 + Math.sin(st.float) * 0.15;
      particles.rotation.y += delta * 0.05;
      camera.position.x = Math.sin(st.float * 0.2) * 0.3;
      camera.lookAt(0, 0.6, 0);
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    const onResize = () => {
      const w = container.clientWidth; const h = container.clientHeight;
      camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      renderer.dispose();
      ball.geometry.dispose(); ball.material.dispose();
      texture.dispose();
      pGeo.dispose(); pMat.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={containerRef} className="stadium-bg" aria-hidden="true" />;
};

export default StadiumBackground;
