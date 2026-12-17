"use client";

import { useEffect, useRef, useState } from "react";
import type * as ThreeTypes from "three";

type EquipmentId = "drone" | "camera";
type ThreeNamespace = typeof import("three");

const equipment: Record<EquipmentId, { title: string; detail: string; number: string }> = {
  drone: { title: "Drone", detail: "5 INCH FPV QUADCOPTER", number: "01" },
  camera: { title: "Camera", detail: "CINEMA LINE CAMERA", number: "02" },
};

export function EquipmentExperience() {
  const stageRef = useRef<HTMLDivElement>(null);
  const modelGroupsRef = useRef<Partial<Record<EquipmentId, ThreeTypes.Group>>>({});
  const [status, setStatus] = useState<"waiting" | "loading" | "ready" | "fallback">("waiting");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    let cancelled = false;
    let started = false;
    let renderer: ThreeTypes.WebGLRenderer | undefined;
    let controls: import("three/addons/controls/OrbitControls.js").OrbitControls | undefined;
    let animationFrame = 0;
    let resizeObserver: ResizeObserver | undefined;
    let visibilityObserver: IntersectionObserver | undefined;
    let themeObserver: MutationObserver | undefined;
    let sceneToDispose: ThreeTypes.Scene | undefined;
    let cameraGroup: ThreeTypes.Group | undefined;

    const startScene = async () => {
      if (started || cancelled) return;
      started = true;
      setStatus("loading");

      try {
        const THREE = await import("three");
        const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
        if (cancelled || !stage) return;

        const scene = new THREE.Scene();
        sceneToDispose = scene;
        const canvasStyle = getComputedStyle(document.documentElement);
        let currentBackground = canvasStyle.getPropertyValue("--sage").trim() || "#a8b39a";
        scene.background = new THREE.Color(currentBackground);
        themeObserver = new MutationObserver(() => {
          const nextBackground = getComputedStyle(document.documentElement).getPropertyValue("--sage").trim();
          if (nextBackground && nextBackground !== currentBackground) {
            (scene.background as ThreeTypes.Color).set(nextBackground);
            currentBackground = nextBackground;
          }
        });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

        const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
        camera.position.set(3.4, 2.1, 4.6);
        camera.lookAt(0, 0, 0);

        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.25 : 1.7));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.1;
        renderer.domElement.className = "equipment-canvas";
        renderer.domElement.setAttribute("aria-label", "Interactive 3D models of an iFlight Nazgul Evoque F5 V3 drone and a Sony FX3 camera. Drag to orbit both models.");
        renderer.domElement.setAttribute("role", "img");
        stage.appendChild(renderer.domElement);

        scene.add(new THREE.HemisphereLight(0xf5f4e9, 0x30352d, 2.1));
        const keyLight = new THREE.DirectionalLight(0xffffff, 3.1);
        keyLight.position.set(-3.5, 5, 4);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xd8ff3e, 1.8);
        rimLight.position.set(4, 2.8, -3.5);
        scene.add(rimLight);

        const halo = new THREE.Mesh(
          new THREE.TorusGeometry(1.95, 0.006, 4, 160),
          new THREE.MeshBasicMaterial({ color: 0xf4f3ed, transparent: true, opacity: 0.7 }),
        );
        halo.rotation.x = Math.PI / 2.4;
        halo.position.y = -0.76;
        scene.add(halo);

        cameraGroup = createSonyFx3Model(THREE);
        cameraGroup.scale.setScalar(0.62);
        cameraGroup.position.set(1.72, 0.05, 0);
        modelGroupsRef.current.camera = cameraGroup;
        scene.add(cameraGroup);

        controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.055;
        controls.enablePan = false;
        controls.minDistance = 3.2;
        controls.maxDistance = 7;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        controls.autoRotate = false;
        controls.target.set(0, 0, 0);

        const resize = () => {
          if (!renderer || !stage) return;
          const width = stage.clientWidth;
          const height = stage.clientHeight;
          if (!width || !height) return;
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          if (width < 620) {
            cameraGroup?.position.set(0, -1.05, 0);
            cameraGroup?.scale.setScalar(0.42);
            camera.position.set(0, 0.15, 8.8);
          } else {
            cameraGroup?.position.set(1.72, 0.05, 0);
            cameraGroup?.scale.setScalar(0.62);
            camera.position.set(0, 2.1, 8.6);
          }
          controls?.target.set(width < 620 ? 0 : 1.72, width < 620 ? -1.05 : 0.05, 0);
          camera.updateProjectionMatrix();
        };
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(stage);
        resize();

        let inView = false;
        const render = () => {
          if (cancelled || !renderer || !controls || !cameraGroup) return;
          if (!reducedMotion) cameraGroup.rotation.y -= 0.0012;
          controls.update();
          renderer.render(scene, camera);
          if (inView) animationFrame = requestAnimationFrame(render);
        };

        visibilityObserver = new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          cancelAnimationFrame(animationFrame);
          if (inView) animationFrame = requestAnimationFrame(render);
        }, { threshold: 0.05 });
        visibilityObserver.observe(stage);
        setStatus("ready");
      } catch {
        if (!cancelled) setStatus("fallback");
      }
    };

    if ("IntersectionObserver" in window) {
      const loadObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          loadObserver.disconnect();
          void startScene();
        }
      }, { rootMargin: "240px 0px" });
      loadObserver.observe(stage);
      return () => {
        cancelled = true;
        loadObserver.disconnect();
        visibilityObserver?.disconnect();
        resizeObserver?.disconnect();
        themeObserver?.disconnect();
        cancelAnimationFrame(animationFrame);
        controls?.dispose();
        disposeScene(sceneToDispose);
        modelGroupsRef.current = {};
        renderer?.dispose();
        renderer?.domElement.remove();
      };
    }

    void startScene();
    return () => {
      cancelled = true;
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      themeObserver?.disconnect();
      cancelAnimationFrame(animationFrame);
      controls?.dispose();
      disposeScene(sceneToDispose);
      modelGroupsRef.current = {};
      renderer?.dispose();
      renderer?.domElement.remove();
    };
  }, []);

  function rotateModel(id: EquipmentId, direction: number) {
    const group = modelGroupsRef.current[id];
    if (group) group.rotation.y += direction * 0.34;
  }

  return (
    <div className="equipment-experience scroll-reveal">
      <div className="equipment-viewer-frame">
        <div
          id="equipment-model-stage"
          ref={stageRef}
          className={`equipment-model-stage ${status === "ready" ? "is-ready" : ""}`}
          role="group"
          aria-label="Interactive equipment models"
        >
          <div className="equipment-drone-image">
            <img src="/graphite-fpv-drone.png" alt="Graphite FPV drone with a camera mounted on top, photographed in a sketch-like monochrome style" />
          </div>
          {status !== "ready" && <StaticModelFallback />}
          {status === "loading" && <span className="viewer-status">PREPARING CAMERA MODEL</span>}
          {status === "fallback" && <span className="viewer-status">STATIC PREVIEWS · WEBGL UNAVAILABLE</span>}
          {status === "waiting" && <span className="viewer-status">INTERACTIVE 3D MODELS</span>}
          <span className="viewer-corner viewer-corner-tl" aria-hidden="true" />
          <span className="viewer-corner viewer-corner-br" aria-hidden="true" />
          <div className="equipment-card-labels">
            {(Object.keys(equipment) as EquipmentId[]).map((id) => (
              <article className="equipment-model-card" key={id}>
                <p className="eyebrow">{equipment[id].number} / {equipment[id].detail}</p>
                <h3>{equipment[id].title}</h3>
                {id === "camera" ? (
                  <div className="viewer-actions">
                    <span className="viewer-instruction">DRAG TO ORBIT</span>
                    <button type="button" className="viewer-rotate" onClick={() => rotateModel(id, -1)} aria-label={`Rotate ${equipment[id].title} left`} disabled={status !== "ready"}>←</button>
                    <button type="button" className="viewer-rotate" onClick={() => rotateModel(id, 1)} aria-label={`Rotate ${equipment[id].title} right`} disabled={status !== "ready"}>→</button>
                  </div>
                ) : <span className="viewer-instruction">PHOTO REFERENCE</span>}
              </article>
            ))}
          </div>
        </div>
      </div>
      <p className="equipment-viewer-note">Drone photograph reference · Sony FX3 interactive 3D model.</p>
    </div>
  );
}

function StaticModelFallback() {
  return (
    <div className="equipment-static-pair" aria-hidden="true">
      <div className="static-camera"><i className="static-camera-body" /><i className="static-camera-lens" /><i className="static-camera-top" /><i className="static-camera-screen" /></div>
    </div>
  );
}

function material(THREE: ThreeNamespace, color: number | string, roughness = 0.55, metalness = 0.25) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function box(
  THREE: ThreeNamespace,
  parent: ThreeTypes.Group,
  size: [number, number, number],
  position: [number, number, number],
  mat: ThreeTypes.Material,
  rotation?: [number, number, number],
) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), mat);
  mesh.position.set(...position);
  if (rotation) mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function cylinder(
  THREE: ThreeNamespace,
  parent: ThreeTypes.Group,
  radiusTop: number,
  radiusBottom: number,
  height: number,
  position: [number, number, number],
  mat: ThreeTypes.Material,
  rotation: [number, number, number] = [0, 0, 0],
) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, 24), mat);
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function createSonyFx3Model(THREE: ThreeNamespace) {
  const group = new THREE.Group();
  const bodyMaterial = material(THREE, 0x1c1f1b, 0.72, 0.38);
  const gripMaterial = material(THREE, 0x111310, 0.92, 0.08);
  const metal = material(THREE, 0x555a52, 0.38, 0.82);
  const darkMetal = darken(THREE, metal);
  const lensBody = material(THREE, 0x131411, 0.34, 0.68);
  const lensRing = material(THREE, 0x777a70, 0.25, 0.9);
  const glass = new THREE.MeshStandardMaterial({ color: 0x2b515b, roughness: 0.12, metalness: 0.9, emissive: 0x0a1b20 });
  const red = new THREE.MeshStandardMaterial({ color: 0xdb4438, roughness: 0.32, metalness: 0.24, emissive: 0x340600 });

  // Magnesium body with a formed grip on the right side.
  const outline = new THREE.Shape();
  outline.moveTo(-1.04, -0.61); outline.lineTo(0.5, -0.61); outline.quadraticCurveTo(0.56, -0.61, 0.6, -0.56);
  outline.lineTo(0.67, -0.48); outline.lineTo(0.91, -0.42); outline.quadraticCurveTo(1.08, -0.35, 1.1, -0.17);
  outline.lineTo(1.1, 0.43); outline.quadraticCurveTo(1.08, 0.58, 0.91, 0.6); outline.lineTo(-0.98, 0.6);
  outline.quadraticCurveTo(-1.1, 0.58, -1.1, 0.44); outline.lineTo(-1.1, -0.46); outline.quadraticCurveTo(-1.1, -0.59, -1.04, -0.61);
  const bodyGeometry = new THREE.ExtrudeGeometry(outline, { depth: 1.13, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.045, bevelThickness: 0.035 });
  bodyGeometry.translate(0, 0, -0.565);
  const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
  body.castShadow = true; body.receiveShadow = true; group.add(body);

  // FX3 E-mount with a shorter 24 mm G Master lens barrel and concentric glass.
  cylinder(THREE, group, 0.62, 0.58, 0.18, [0, 0.03, 0.63], metal, [Math.PI / 2, 0, 0]);
  cylinder(THREE, group, 0.52, 0.55, 0.25, [0, 0.03, 0.82], lensBody, [Math.PI / 2, 0, 0]);
  cylinder(THREE, group, 0.47, 0.52, 0.12, [0, 0.03, 1.0], lensRing, [Math.PI / 2, 0, 0]);
  cylinder(THREE, group, 0.49, 0.47, 0.26, [0, 0.03, 1.17], lensBody, [Math.PI / 2, 0, 0]);
  cylinder(THREE, group, 0.44, 0.46, 0.055, [0, 0.03, 1.325], lensRing, [Math.PI / 2, 0, 0]);
  cylinder(THREE, group, 0.39, 0.39, 0.025, [0, 0.03, 1.37], glass, [Math.PI / 2, 0, 0]);
  for (const [z, radius] of [[0.94, 0.52], [1.08, 0.5], [1.29, 0.455], [1.39, 0.405]] as const) {
    const trim = new THREE.Mesh(new THREE.TorusGeometry(radius, z === 1.08 ? 0.016 : 0.009, 8, 64), lensRing);
    trim.position.set(0, 0.03, z);
    group.add(trim);
  }
  // Fine concentric ridges catch light on the focus and aperture rings.
  for (let ridge = 0; ridge < 18; ridge += 1) {
    const z = 0.84 + ridge * 0.011;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.535, 0.006, 5, 48), ridge % 2 ? lensBody : lensRing);
    rib.position.set(0, 0.03, z);
    group.add(rib);
  }
  for (let ridge = 0; ridge < 12; ridge += 1) {
    const z = 1.12 + ridge * 0.012;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.005, 5, 48), lensBody);
    rib.position.set(0, 0.03, z);
    group.add(rib);
  }
  for (let index = 0; index < 12; index += 1) {
    const angle = (Math.PI * 2 * index) / 12;
    cylinder(THREE, group, 0.016, 0.016, 0.035, [Math.cos(angle) * 0.54, 0.03 + Math.sin(angle) * 0.54, 0.72], darken(THREE, metal), [Math.PI / 2, 0, 0]);
  }

  // Sculpted hand grip and its fine rubber texture.
  for (let index = 0; index < 8; index += 1) {
    const y = -0.44 + index * 0.12;
    box(THREE, group, [0.27, 0.025, 0.16], [0.78, y, -0.09], gripMaterial, [0, 0, -0.08]);
  }
  // Flat top deck with the FX3 shoe, threaded mounting points, and record controls.
  box(THREE, group, [0.5, 0.08, 0.42], [-0.55, 0.64, -0.14], bodyMaterial);
  box(THREE, group, [0.3, 0.055, 0.33], [-0.17, 0.65, -0.12], metal);
  box(THREE, group, [0.22, 0.035, 0.26], [-0.17, 0.695, -0.12], darkMetal);
  for (const x of [-0.91, -0.53, -0.15, 0.23, 0.61]) {
    for (const z of [-0.43, -0.08]) {
      const mount = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.012, 6, 20), metal);
      mount.rotation.x = Math.PI / 2;
      mount.position.set(x, 0.625, z);
      group.add(mount);
      cylinder(THREE, group, 0.036, 0.036, 0.012, [x, 0.624, z], darkMetal);
    }
  }
  cylinder(THREE, group, 0.1, 0.1, 0.075, [0.56, 0.67, -0.35], red);
  cylinder(THREE, group, 0.105, 0.105, 0.08, [-0.76, 0.67, -0.35], metal);
  cylinder(THREE, group, 0.075, 0.075, 0.08, [0.86, 0.63, -0.1], darken(THREE, metal));
  cylinder(THREE, group, 0.055, 0.055, 0.055, [0.36, 0.66, 0.12], darken(THREE, metal));

  // FX3 side screen door is folded closed, with panel seams and cooling slots.
  box(THREE, group, [0.035, 0.56, 0.72], [-1.105, -0.015, -0.05], bodyMaterial);
  box(THREE, group, [0.012, 0.42, 0.54], [-1.128, -0.035, -0.04], gripMaterial);
  box(THREE, group, [0.018, 0.08, 0.18], [-1.14, -0.39, -0.36], metal);
  for (let vent = 0; vent < 8; vent += 1) {
    box(THREE, group, [0.024, 0.035, 0.5], [1.104, -0.34 + vent * 0.075, -0.12], darken(THREE, metal));
  }
  for (const z of [-0.39, -0.2, 0.19, 0.39]) {
    cylinder(THREE, group, 0.042, 0.042, 0.025, [-1.13, 0.29, z], metal, [0, 0, Math.PI / 2]);
  }

  // Restrained Sony, Alpha, FX3, and 24 mm G Master markings are modeled as decals.
  addCameraLabel(THREE, group, "α", 0.17, 0.17, [0.79, 0.24, 0.578], [0, 0, 0], "#d8d9d5", 78);
  addCameraLabel(THREE, group, "FX3", 0.25, 0.1, [-0.79, -0.38, 0.578], [0, 0, 0], "#b9bbb4", 48);
  addCameraLabel(THREE, group, "SONY", 0.34, 0.08, [1.124, 0.04, -0.16], [0, Math.PI / 2, 0], "#d6d7d2", 50);
  addCameraLabel(THREE, group, "FE 1.4 / 24 GM", 0.42, 0.075, [0, 0.525, 1.07], [-Math.PI / 2, 0, 0], "#e0e0db", 38);
  addCameraLabel(THREE, group, "G", 0.12, 0.12, [0.48, 0.19, 1.04], [0, Math.PI / 2, 0], "#ec6a24", 82);

  // Ports, tally lights, strap lugs, and small body controls.
  for (let index = 0; index < 4; index += 1) {
    box(THREE, group, [0.14, 0.1, 0.035], [-0.72 + index * 0.2, -0.69, -0.25], darken(THREE, metal));
  }
  box(THREE, group, [0.075, 0.17, 0.14], [-1.13, 0.48, -0.13], metal);
  box(THREE, group, [0.075, 0.17, 0.14], [1.13, 0.42, -0.16], metal);
  box(THREE, group, [0.1, 0.075, 0.04], [-0.94, 0.52, 0.58], red);
  cylinder(THREE, group, 0.045, 0.045, 0.035, [0.8, 0.54, 0.34], red, [Math.PI / 2, 0, 0]);

  addSoftGroundingShadow(THREE, group, 3.7, 2.7, -0.76);
  group.rotation.y = -0.2;
  group.scale.setScalar(0.92);
  return group;
}

function darken(THREE: ThreeNamespace, source: ThreeTypes.Material) {
  const original = source as ThreeTypes.MeshStandardMaterial;
  return new THREE.MeshStandardMaterial({ color: original.color.clone().multiplyScalar(0.72), roughness: original.roughness, metalness: original.metalness });
}

function addCameraLabel(
  THREE: ThreeNamespace,
  parent: ThreeTypes.Group,
  text: string,
  width: number,
  height: number,
  position: [number, number, number],
  rotation: [number, number, number],
  color: string,
  fontSize: number,
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) return;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = color;
  context.font = `600 ${fontSize}px Arial, sans-serif`;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2, canvas.width - 12);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false }),
  );
  label.position.set(...position);
  label.rotation.set(...rotation);
  label.renderOrder = 2;
  parent.add(label);
}

function addSoftGroundingShadow(THREE: ThreeNamespace, parent: ThreeTypes.Group, width: number, depth: number, y: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  if (!context) return;
  const gradient = context.createRadialGradient(64, 64, 8, 64, 64, 62);
  gradient.addColorStop(0, "rgba(18, 22, 16, 0.32)");
  gradient.addColorStop(0.56, "rgba(18, 22, 16, 0.17)");
  gradient.addColorStop(1, "rgba(18, 22, 16, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(width, depth),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = y;
  shadow.renderOrder = -1;
  parent.add(shadow);
}

function disposeScene(scene: ThreeTypes.Scene | undefined) {
  scene?.traverse((object) => {
    const mesh = object as ThreeTypes.Mesh;
    mesh.geometry?.dispose();
    const materials = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
    materials.forEach((item) => {
      const material = item as ThreeTypes.MeshStandardMaterial;
      material.map?.dispose();
      material.dispose();
    });
  });
}
