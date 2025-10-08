import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// Scene setup
const canvas = document.getElementById("webgi-canvas");
const scene = new THREE.Scene();

// Camera setup
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.set(3.6, -0.04, -3.93);
const target = new THREE.Vector3(8.16, -0.13, 0.51);
camera.lookAt(target);

// Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: true,
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.outputColorSpace = THREE.SRGBColorSpace;

// Lights
scene.add(new THREE.AmbientLight(0xffffff, 1));
const dirLight = new THREE.DirectionalLight(0xffffff, 2);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

// Load Eyeglasses model
let glasses;
const loader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath(
  "https://www.gstatic.com/draco/versioned/decoders/1.5.7/"
);
loader.setDRACOLoader(dracoLoader);

loader.load(
  "./eyeglasses.glb",
  (gltf) => {
    glasses = gltf.scene;
    glasses.scale.set(1.2, 1.2, 1.2);
    glasses.position.set(-0.7, -0.5, 0.7);
    scene.add(glasses);
    document.querySelector(".loader").style.display = "none";
    introAnimation();
    animate();
  },
  (xhr) => {
    document.querySelector(".progress").style.transform = `scaleX(${
      xhr.loaded / xhr.total
    })`;
  },
  (error) => console.error("Model load error:", error)
);

// Resize
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  camera.lookAt(target);
  renderer.render(scene, camera);
}

// INTRO ANIMATION (replicates WebGi intro)
function introAnimation() {
  const tl = gsap.timeline();
  tl.to(".loader", { x: "150%", duration: 0.8, ease: "power4.inOut", delay: 1 })
    .fromTo(
      camera.position,
      { x: 3.6, y: -0.04, z: -3.93 },
      { x: -3.6, y: -0.04, z: -3.93, duration: 4, ease: "power2.inOut" },
      "-=0.8"
    )
    .fromTo(
      target,
      { x: 4.16, y: 0.14, z: 0.51 },
      { x: 2, y: -0.14, z: 0.51, duration: 4, ease: "power2.inOut" },
      "-=4"
    )
    .fromTo(
      ".header--container",
      { opacity: 0, y: "-100%" },
      { opacity: 1, y: "0%", ease: "power1.inOut", duration: 0.8 },
      "-=1"
    )
    .fromTo(
      ".hero--content",
      { opacity: 0, x: "-50%" },
      {
        opacity: 1,
        x: "0%",
        ease: "power4.inOut",
        duration: 1.8,
        onComplete: setupScrollAnimations,
      },
      "-=1"
    );
}

// SCROLL ANIMATIONS — identical to WebGi sequence
function setupScrollAnimations() {
  document.body.style.overflowY = "scroll";

  // PERFORMANCE
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".cam-view-2",
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    })
    .to(camera.position, { x: -2.5, y: 0.2, z: -3.5 })
    .to(target, { x: -1.8, y: -0.1, z: 0.9 }, "<")
    .to(
      ".hero--content",
      { opacity: 0, xPercent: -100, ease: "power4.out" },
      "<"
    );

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".cam-view-3",
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    })
    .to(camera.position, { x: -0.07, y: 5.45, z: -3.7 })
    .to(target, { x: -0.04, y: -0.52, z: 0.61 }, "<")
    .fromTo(
      ".power--content",
      { opacity: 0, x: "-110%" },
      { opacity: 1, x: "0%" }
    );

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".cam-view-4",
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    })
    .to(camera.position, { x: -5.5, y: 1.7, z: 5 })
    .to(target, { x: 0.04, y: 0.2, z: 0.6 }, "<")
    .fromTo(
      ".autofocus--content",
      { opacity: 0, y: "130%" },
      { opacity: 1, y: "0%" }
    );

  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".cam-view-5",
        start: "top bottom",
        end: "top top",
        scrub: true,
      },
    })
    .to(camera.position, { x: -0.3, y: -0.3, z: -4.85 })
    .to(target, { x: -0.9, y: -0.17, z: 0.1 }, "<")
    .fromTo(
      ".explore--content",
      { opacity: 0, x: "130%" },
      { opacity: 1, x: "0%" }
    );
}
