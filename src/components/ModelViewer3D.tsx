"use client";

import React, { useEffect, useRef, useState } from "react";
import { Box, Grid3X3, RotateCcw } from "lucide-react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Locale } from "@/types/portfolio";

interface ModelViewer3DProps {
  modelSrc: string;
  locale: Locale;
}

const LABELS_BY_LOCALE: Record<
  Locale,
  {
    title: string;
    hint: string;
    loading: string;
    wireframe: string;
    reset: string;
    error: string;
  }
> = {
  ja: {
    title: "3Dモデル ビューア (FBX)",
    hint: "左ドラッグ: 回転 · ホイール: 拡大/縮小 · 右ドラッグ: 移動",
    loading: "3Dモデルを読み込み中...",
    wireframe: "ワイヤー",
    reset: "リセット",
    error: "3Dモデルの読み込みに失敗しました。",
  },
  en: {
    title: "Interactive 3D Model Viewer (FBX)",
    hint: "Left Drag: Orbit · Scroll: Zoom · Right Drag: Pan",
    loading: "Loading 3D model...",
    wireframe: "Wireframe",
    reset: "Reset",
    error: "Failed to load 3D model.",
  },
  ko: {
    title: "3D 모델 뷰어 (FBX)",
    hint: "좌클릭 드래그: 회전 · 휠: 확대/축소 · 우클릭 드래그: 이동",
    loading: "3D 모델 불러오는 중...",
    wireframe: "와이어프레임",
    reset: "초기화",
    error: "3D 모델을 불러오지 못했습니다.",
  },
};

const TEXTURE_SETS = [
  "galss_tex",
  "light_tex",
  "metal_grey",
  "metal_mid",
  "metal_white",
  "openPBR_shader1",
  "pipe_tex",
] as const;

type TextureSetKey = (typeof TEXTURE_SETS)[number];

function resolveTextureSet(matName: string, meshName: string): TextureSetKey | null {
  const combined = `${matName} ${meshName}`.toLowerCase();
  for (const key of TEXTURE_SETS) {
    if (combined.includes(key.toLowerCase())) return key;
  }
  if (combined.includes("light")) return "light_tex";
  if (combined.includes("glass") || combined.includes("galss")) return "galss_tex";
  if (combined.includes("pipe")) return "pipe_tex";
  if (combined.includes("grey") || combined.includes("gray")) return "metal_grey";
  if (combined.includes("white")) return "metal_white";
  if (combined.includes("mid")) return "metal_mid";
  return null;
}

/** Interactive Three.js FBX viewer with Substance PBR texture mapping, orbit, zoom, pan, wireframe, and auto-rotate. */
export default function ModelViewer3D({ modelSrc, locale }: ModelViewer3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelGroupRef = useRef<THREE.Object3D | null>(null);
  const defaultCamPosRef = useRef<THREE.Vector3>(new THREE.Vector3(3, 2, 4));
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const [progress, setProgress] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [wireframe, setWireframe] = useState<boolean>(false);

  const labels = LABELS_BY_LOCALE[locale];
  const isGlb =
    modelSrc.toLowerCase().split("?")[0].endsWith(".glb") ||
    modelSrc.toLowerCase().split("?")[0].endsWith(".gltf");
  const viewerTitle = labels.title.replace("(FBX)", isGlb ? "(GLB)" : "(FBX)");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let disposed = false;
    let animationId = 0;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 450;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.82;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0D0D10");

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    scene.environmentIntensity = 0.45;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(3, 2, 4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = false;
    controlsRef.current = controls;

    // Studio lighting
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x222228, 0.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.35);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x88b4ff, 0.65);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    // Preload Substance PBR materials mapped to satellite material names
    const texLoader = new THREE.TextureLoader();
    const loadedTextures: THREE.Texture[] = [];
    const materialCache = new Map<TextureSetKey, THREE.MeshStandardMaterial>();

    const getPbrMaterial = (key: TextureSetKey): THREE.MeshStandardMaterial => {
      const existing = materialCache.get(key);
      if (existing) return existing;

      const base = `/models/textures/satelite/${key}`;
      const loadTex = (file: string, isColor: boolean) => {
        const tex = texLoader.load(`${base}/${file}`);
        tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
        loadedTextures.push(tex);
        return tex;
      };

      const isGlass = key === "galss_tex";
      const isLight = key === "light_tex";

      const mat = new THREE.MeshStandardMaterial({
        map: loadTex("BaseColor.webp", true),
        metalnessMap: loadTex("Metalness.webp", false),
        roughnessMap: loadTex("Roughness.webp", false),
        normalMap: loadTex("Normal.webp", false),
        metalness: 1.0,
        roughness: 1.0,
        transparent: isGlass,
        opacity: isGlass ? 0.55 : 1.0,
        emissive: isLight ? new THREE.Color("#f59e0b") : new THREE.Color("#000000"),
        emissiveIntensity: isLight ? 1.4 : 0.0,
      });

      materialCache.set(key, mat);
      return mat;
    };

    setIsLoading(true);
    setLoadError(false);
    setProgress(0);

    const setupLoadedObject = (object: THREE.Object3D, applyCustomPbr: boolean) => {
      if (disposed) return;

      object.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;

          if (applyCustomPbr) {
            if (Array.isArray(mesh.material)) {
              mesh.material = mesh.material.map((m) => {
                const key = resolveTextureSet(m?.name ?? "", mesh.name);
                return key ? getPbrMaterial(key) : m;
              });
            } else {
              const key = resolveTextureSet(mesh.material?.name ?? "", mesh.name);
              if (key) {
                mesh.material = getPbrMaterial(key);
              }
            }
          } else {
            // Convert KHR_materials_transmission to stable alpha-blended physical glass
            // to prevent screen-space transmission pass & double-wall shimmer during orbit
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const m of mats) {
              if (
                m &&
                "transmission" in m &&
                typeof (m as THREE.MeshPhysicalMaterial).transmission === "number" &&
                (m as THREE.MeshPhysicalMaterial).transmission > 0
              ) {
                const phys = m as THREE.MeshPhysicalMaterial;
                const isClearGlass =
                  phys.color.r > 0.85 && phys.color.g > 0.85 && phys.color.b > 0.85;
                phys.transmission = 0;
                phys.transparent = true;
                phys.opacity = isClearGlass ? 0.28 : 0.48;
                phys.depthWrite = false;
                phys.side = THREE.FrontSide;
                phys.roughness = Math.min(phys.roughness, 0.12);
                phys.clearcoat = Math.max(phys.clearcoat, 0.8);
                phys.needsUpdate = true;
              }
            }
          }
        }
      });

      const pivot = new THREE.Group();
      pivot.add(object);
      pivot.updateMatrixWorld(true);

      const initialBox = new THREE.Box3().setFromObject(pivot);
      const size = initialBox.getSize(new THREE.Vector3());
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = 2.6 / maxDim;

      pivot.scale.setScalar(scale);
      pivot.updateMatrixWorld(true);

      const scaledBox = new THREE.Box3().setFromObject(pivot);
      const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
      pivot.position.sub(scaledCenter);
      pivot.updateMatrixWorld(true);

      const finalSize = new THREE.Box3()
        .setFromObject(pivot)
        .getSize(new THREE.Vector3());
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      const aspect = camera.aspect || 16 / 9;
      const distH = finalSize.y / 2 / Math.tan(fovRad / 2);
      const distW = finalSize.x / 2 / (Math.tan(fovRad / 2) * aspect);
      const fitDist = Math.max(distH, distW, 0.6) * 0.88 + finalSize.z * 0.32;

      scene.add(pivot);
      modelGroupRef.current = pivot;

      const defaultPos = new THREE.Vector3(0, finalSize.y * 0.1, fitDist);
      camera.position.copy(defaultPos);
      defaultCamPosRef.current.copy(defaultPos);
      controls.target.set(0, 0, 0);
      controls.update();

      setIsLoading(false);
    };

    const onProgress = (xhr: ProgressEvent) => {
      if (disposed) return;
      if (xhr.lengthComputable && xhr.total > 0) {
        setProgress(Math.round((xhr.loaded / xhr.total) * 100));
      }
    };

    const onError = () => {
      if (disposed) return;
      setIsLoading(false);
      setLoadError(true);
    };

    let dracoLoader: DRACOLoader | null = null;

    if (isGlb) {
      dracoLoader = new DRACOLoader();
      dracoLoader.setDecoderPath("/draco/");
      const gltfLoader = new GLTFLoader();
      gltfLoader.setDRACOLoader(dracoLoader);
      gltfLoader.load(
        modelSrc,
        (gltf) => setupLoadedObject(gltf.scene, false),
        onProgress,
        onError
      );
    } else {
      const fbxLoader = new FBXLoader();
      fbxLoader.load(
        modelSrc,
        (object) => setupLoadedObject(object, true),
        onProgress,
        onError
      );
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const animate = () => {
      if (disposed) return;
      animationId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      dracoLoader?.dispose();
      cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      controls.dispose();
      loadedTextures.forEach((t) => t.dispose());
      materialCache.forEach((m) => m.dispose());
      envTexture.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelSrc, isGlb]);

  useEffect(() => {
    const model = modelGroupRef.current;
    if (!model) return;
    model.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((mat) => {
          if (mat && "wireframe" in mat) {
            (mat as THREE.MeshStandardMaterial).wireframe = wireframe;
          }
        });
      }
    });
  }, [wireframe]);

  const handleReset = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.copy(defaultCamPosRef.current);
    controlsRef.current.target.set(0, 0, 0);
    controlsRef.current.update();
  };

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-zinc-300 sm:text-sm">
          <Box className="h-4 w-4 text-amber-400" />
          <span>{viewerTitle}</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-400">
          {labels.hint}
        </span>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#272730] bg-[#0D0D10]">
        <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

        {/* Toolbar */}
        <div className="absolute top-3 right-3 z-10 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setWireframe((prev) => !prev)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-medium backdrop-blur-sm transition ${
              wireframe
                ? "border-amber-500 bg-amber-500 text-zinc-950 font-semibold"
                : "border-white/15 bg-black/65 text-zinc-200 hover:bg-black/85"
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            <span>{labels.wireframe}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-black/65 px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-200 backdrop-blur-sm transition hover:bg-black/85"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{labels.reset}</span>
          </button>
        </div>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#0D0D10]/90">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-zinc-700 border-t-amber-500" />
            <p className="font-mono text-xs text-zinc-300">
              {labels.loading} {progress > 0 ? `${progress}%` : ""}
            </p>
          </div>
        )}

        {/* Error Overlay */}
        {loadError && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#0D0D10]/90 p-4 text-center">
            <p className="font-mono text-xs text-rose-400">{labels.error}</p>
          </div>
        )}
      </div>
    </div>
  );
}
