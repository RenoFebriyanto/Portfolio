import { useEffect, useRef, useState, useCallback } from 'react';

export type SwordRenderMode = 'textured' | 'clay' | 'wireframe';

export interface SwordModelStats {
  vertices: number;
  triangles: number;
  meshes: number;
}

interface SwordViewerProps {
  mode: SwordRenderMode;
  onModeChange?: (mode: SwordRenderMode) => void;
  onStatsReady?: (stats: SwordModelStats) => void;
}

const MODEL_PATH = '/models/3dswordmediavalmodel/SwordMediaval.glb';

export function SwordViewer({ mode, onModeChange, onStatsReady }: SwordViewerProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const modeRef = useRef<SwordRenderMode>(mode);
  const applyModeRef = useRef<((m: SwordRenderMode) => void) | null>(null);
  const zoomFnRef = useRef<((factor: number) => void) | null>(null);
  const resetFnRef = useRef<(() => void) | null>(null);
  const autoRotateRef = useRef<boolean>(true);
  const controlsRef = useRef<any>(null);

  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [loaded, setLoaded] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);

  useEffect(() => {
    modeRef.current = mode;
    applyModeRef.current?.(mode);
  }, [mode]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const wrapEl: HTMLDivElement = wrap;
    const canvasEl: HTMLCanvasElement = canvas;

    let destroyed = false;
    let renderer: any = null;
    let scene: any = null;
    let camera: any = null;
    let controls: any = null;
    let pmremGenerator: any = null;
    let envRT: any = null;
    let animId: number | null = null;
    let ro: ResizeObserver | null = null;

    const originalMaterials = new Map<any, any>();
    const wireOverlays: any[] = [];
    let clayMaterial: any = null;
    let wireBaseMaterial: any = null;
    let wireLineMaterial: any = null;

    let defaultCamPos: any = null;
    let defaultTarget: any = null;

    async function init() {
      const THREE = await import('three');
      if (destroyed) return;
      const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
      if (destroyed) return;
      const { DRACOLoader } = await import('three/examples/jsm/loaders/DRACOLoader.js');
      if (destroyed) return;
      const { OrbitControls } = await import('three/examples/jsm/controls/OrbitControls.js');
      if (destroyed) return;
      const { RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js');
      if (destroyed) return;

      renderer = new THREE.WebGLRenderer({
        canvas: canvasEl,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.92;

      scene = new THREE.Scene();

      // Studio environment reflections for metallic sword blade & guard
      pmremGenerator = new THREE.PMREMGenerator(renderer);
      envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envRT.texture;
      scene.environmentIntensity = 0.65;

      camera = new THREE.PerspectiveCamera(36, 1, 0.01, 2000);
      camera.position.set(2.4, 1.2, 3.2);

      // Balanced studio 3-point lighting (avoids washing out light rock/ground textures)
      const hemiLight = new THREE.HemisphereLight(0xf4f7f9, 0x6b7280, 0.45);
      scene.add(hemiLight);

      const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
      keyLight.position.set(4, 6, 5);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight(0xcfdce3, 0.55);
      fillLight.position.set(-5, 2, 3);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight(0x3b66f5, 0.45);
      rimLight.position.set(0, 3, -5);
      scene.add(rimLight);

      // OrbitControls for smooth rotate, zoom, pan
      controls = new OrbitControls(camera, canvasEl);
      controls.enableDamping = true;
      controls.dampingFactor = 0.06;
      controls.enablePan = true;
      controls.screenSpacePanning = true;
      controls.rotateSpeed = 0.85;
      controls.zoomSpeed = 0.95;
      controls.autoRotate = autoRotateRef.current;
      controls.autoRotateSpeed = 1.35;
      controlsRef.current = controls;

      // Blender-style Clay & Wireframe materials
      clayMaterial = new THREE.MeshStandardMaterial({
        color: 0xd4d8de,
        roughness: 0.78,
        metalness: 0.04,
      });

      wireBaseMaterial = new THREE.MeshStandardMaterial({
        color: 0xeef3f6,
        roughness: 0.92,
        metalness: 0.0,
        polygonOffset: true,
        polygonOffsetFactor: 1,
        polygonOffsetUnits: 1,
      });

      wireLineMaterial = new THREE.MeshBasicMaterial({
        color: 0x0d0e11,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });

      function applyRenderMode(targetMode: SwordRenderMode) {
        if (originalMaterials.size === 0) return;

        // Toggle wireframe overlay visibility
        wireOverlays.forEach(overlay => {
          overlay.visible = targetMode === 'wireframe';
        });

        originalMaterials.forEach((origMat, mesh) => {
          if (targetMode === 'textured') {
            mesh.material = origMat;
          } else if (targetMode === 'clay') {
            mesh.material = clayMaterial;
          } else {
            mesh.material = wireBaseMaterial;
          }
        });
      }
      applyModeRef.current = applyRenderMode;

      function resize() {
        if (!renderer || !camera) return;
        const w = wrapEl.clientWidth;
        const h = wrapEl.clientHeight || Math.round(w * 0.68);
        renderer.setSize(w, h, false);
        camera.aspect = w / (h || 1);
        camera.updateProjectionMatrix();
      }

      ro = new ResizeObserver(resize);
      ro.observe(wrapEl);
      resize();

      function frameModel(object: any) {
        const box = new THREE.Box3().setFromObject(object);
        const size = box.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z);
        if (!isFinite(maxDim) || maxDim <= 0) return;

        // Center model at origin
        const center = box.getCenter(new THREE.Vector3());
        object.position.sub(center);

        // Recompute distance so sword fits comfortably in frame
        const fovRad = (camera.fov * Math.PI) / 180;
        const fitH = (maxDim / 2) / Math.tan(fovRad / 2);
        const fitW = fitH / Math.max(camera.aspect, 0.5);
        const dist = 1.28 * Math.max(fitH, fitW);

        defaultTarget = new THREE.Vector3(0, 0, 0);
        defaultCamPos = new THREE.Vector3(dist * 0.62, dist * 0.28, dist * 0.78);

        camera.position.copy(defaultCamPos);
        camera.near = Math.max(0.001, dist / 200);
        camera.far = dist * 100;
        camera.updateProjectionMatrix();

        controls.target.copy(defaultTarget);
        controls.minDistance = maxDim * 0.25;
        controls.maxDistance = maxDim * 3.8;
        controls.update();
      }

      zoomFnRef.current = (factor: number) => {
        if (!camera || !controls) return;
        const offset = camera.position.clone().sub(controls.target);
        const currentDist = offset.length();
        const nextDist = Math.min(
          controls.maxDistance || 100,
          Math.max(controls.minDistance || 0.1, currentDist * factor),
        );
        offset.setLength(nextDist);
        camera.position.copy(controls.target).add(offset);
        controls.update();
      };

      resetFnRef.current = () => {
        if (!camera || !controls || !defaultCamPos || !defaultTarget) return;
        camera.position.copy(defaultCamPos);
        controls.target.copy(defaultTarget);
        controls.update();
      };

      const dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath('/draco/');

      const loader = new GLTFLoader();
      loader.setDRACOLoader(dracoLoader);
      loader.load(
        MODEL_PATH,
        (gltf: any) => {
          if (destroyed) {
            dracoLoader.dispose();
            return;
          }

          const model = gltf.scene;
          let vertices = 0;
          let triangles = 0;
          const meshesToProcess: any[] = [];

          model.traverse((child: any) => {
            if (child.isMesh) {
              meshesToProcess.push(child);
            }
          });

          const meshes = meshesToProcess.length;

          meshesToProcess.forEach((child: any) => {
            const geom = child.geometry;
            if (geom) {
              const posAttr = geom.attributes?.position;
              if (posAttr) vertices += posAttr.count;
              if (geom.index) {
                triangles += Math.round(geom.index.count / 3);
              } else if (posAttr) {
                triangles += Math.round(posAttr.count / 3);
              }
            }

            // Ensure textures use sRGB and store original material
            const mats = Array.isArray(child.material) ? child.material : [child.material];
            mats.forEach((m: any) => {
              if (!m) return;
              if (m.map) m.map.colorSpace = THREE.SRGBColorSpace;
              m.needsUpdate = true;
            });

            originalMaterials.set(child, child.material);

            // Create synchronized wireframe overlay child (outside traverse to avoid recursion)
            const wireMesh = new THREE.Mesh(child.geometry, wireLineMaterial);
            wireMesh.visible = modeRef.current === 'wireframe';
            wireMesh.raycast = () => {};
            child.add(wireMesh);
            wireOverlays.push(wireMesh);
          });

          frameModel(model);
          scene.add(model);
          applyRenderMode(modeRef.current);

          onStatsReady?.({ vertices, triangles, meshes });
          setLoadProgress(100);
          setLoaded(true);
          dracoLoader.dispose();
        },
        (xhr: ProgressEvent) => {
          if (destroyed) return;
          if (xhr.lengthComputable && xhr.total > 0) {
            setLoadProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
          }
        },
        (err: any) => {
          if (destroyed) return;
          console.warn('[SwordViewer] GLB load failed:', err);
          const msg = err?.message ? ` (${err.message})` : '';
          setLoadError(`Could not load 3D GLB model${msg}.`);
          setLoaded(true);
          dracoLoader.dispose();
        },
      );

      function tick() {
        if (destroyed) return;
        animId = requestAnimationFrame(tick);
        controls?.update();
        renderer?.render(scene, camera);
      }
      tick();
    }

    init();

    return () => {
      destroyed = true;
      if (animId !== null) cancelAnimationFrame(animId);
      ro?.disconnect();
      controls?.dispose();
      envRT?.dispose();
      pmremGenerator?.dispose();
      clayMaterial?.dispose();
      wireBaseMaterial?.dispose();
      wireLineMaterial?.dispose();
      renderer?.dispose();
    };
  }, [onStatsReady]);

  const handleZoomIn = useCallback(() => zoomFnRef.current?.(0.78), []);
  const handleZoomOut = useCallback(() => zoomFnRef.current?.(1.28), []);
  const handleReset = useCallback(() => resetFnRef.current?.(), []);

  return (
    <div className="sword-viewer-card bento-card" ref={wrapRef}>
      {/* Top Floating Toolbar: Mode Switcher */}
      <div className="sword-viewer-topbar">
        <div className="sword-mode-group" role="tablist" aria-label="3D Render Mode">
          {(
            [
              { id: 'textured', label: 'Render' },
              { id: 'clay', label: 'Clay Render' },
              { id: 'wireframe', label: 'Wireframe' },
            ] as const
          ).map(item => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={`sword-mode-btn${mode === item.id ? ' active' : ''}`}
              onClick={() => onModeChange?.(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="sword-viewer-actions">
          <button
            type="button"
            className={`sword-ctrl-btn${autoRotate ? ' active' : ''}`}
            onClick={() => setAutoRotate(v => !v)}
            title="Toggle Auto-Rotate"
            aria-label="Toggle Auto-Rotate"
          >
            ↻ Auto
          </button>
          <button
            type="button"
            className="sword-ctrl-btn"
            onClick={handleZoomIn}
            title="Zoom In"
            aria-label="Zoom In"
          >
            +
          </button>
          <button
            type="button"
            className="sword-ctrl-btn"
            onClick={handleZoomOut}
            title="Zoom Out"
            aria-label="Zoom Out"
          >
            −
          </button>
          <button
            type="button"
            className="sword-ctrl-btn"
            onClick={handleReset}
            title="Reset Camera"
            aria-label="Reset Camera"
          >
            Reset
          </button>
        </div>
      </div>

      {/* 3D Canvas */}
      <canvas ref={canvasRef} className="sword-viewer-canvas" />

      {/* Loading overlay */}
      {!loaded && (
        <div className="sword-viewer-loading">
          <div className="sword-loading-label">
            LOADING 3D GLB MODEL {loadProgress > 0 ? `· ${loadProgress}%` : '...'}
          </div>
          <div className="sword-loading-bar">
            <div className="sword-loading-fill" style={{ width: `${Math.max(12, loadProgress)}%` }} />
          </div>
        </div>
      )}

      {loadError && (
        <div className="sword-viewer-error">
          <p>{loadError}</p>
        </div>
      )}

      {/* Bottom hint bar */}
      <div className="sword-viewer-footer">
        <span className="sword-viewer-hint">
          Drag to rotate · Scroll or + / − to zoom · Right-drag to pan
        </span>
        <span className="sword-viewer-badge">
          {mode === 'textured' && 'Render · PBR Texture'}
          {mode === 'clay' && 'Clay Render · Blender'}
          {mode === 'wireframe' && 'Wireframe · Topology'}
        </span>
      </div>
    </div>
  );
}
