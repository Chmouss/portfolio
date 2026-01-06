//logique Three.js (scène, caméra, rendu, animations)

//sample code :a 

import * as THREE from "three";

export default class Experience {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  mesh: THREE.Mesh;

  constructor(container: HTMLDivElement) {
    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    this.camera.position.z = 4;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(this.renderer.domElement);

    // Cube
    this.mesh = new THREE.Mesh(
      new THREE.BoxGeometry(),
      new THREE.MeshStandardMaterial({ color: "hotpink" })
    );
    this.scene.add(this.mesh);

    // Light
    const light = new THREE.AmbientLight(0xffffff, 1);
    this.scene.add(light);

    // Animation
    this.animate();
  }

  animate = () => {
    this.mesh.rotation.y += 0.01;
    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.animate);
  };

  destroy() {
    this.renderer.dispose();
  }
}