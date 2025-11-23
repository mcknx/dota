import * as THREE from 'three';
import { store } from '../../store/store';
import { setHeroPosition, setTargetPosition } from '../../store/gameSlice';
import { mockService } from '../../store/mockService';

export class GameEngine {
    private scene: THREE.Scene;
    private camera: THREE.PerspectiveCamera;
    private renderer: THREE.WebGLRenderer;
    private hero: THREE.Mesh;
    private clickMarker: THREE.Mesh;
    private raycaster: THREE.Raycaster;
    private mouse: THREE.Vector2;
    private ground: THREE.Mesh;
    private animationId: number | null = null;

    constructor(container: HTMLElement) {
        // --- Three.js Setup ---
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x222222);

        this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.set(0, 50, 40);
        this.camera.lookAt(0, 0, 0);

        this.renderer = new THREE.WebGLRenderer({ antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;

        // Cleanup existing canvases
        const existingCanvases = container.querySelectorAll('canvas');
        existingCanvases.forEach(c => c.remove());

        container.appendChild(this.renderer.domElement);

        // Lights
        this.scene.add(new THREE.AmbientLight(0xffffff, 0.5));
        const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
        dirLight.position.set(20, 50, 20);
        dirLight.castShadow = true;
        this.scene.add(dirLight);

        // Ground
        const mapSize = 50;
        this.ground = new THREE.Mesh(
            new THREE.PlaneGeometry(mapSize, mapSize),
            new THREE.MeshStandardMaterial({ color: 0x334433, side: THREE.DoubleSide })
        );
        this.ground.rotation.x = -Math.PI / 2;
        this.ground.receiveShadow = true;
        this.scene.add(this.ground);
        this.scene.add(new THREE.GridHelper(mapSize, 20, 0x555555, 0x444444));

        // Hero
        this.hero = new THREE.Mesh(
            new THREE.BoxGeometry(2, 4, 2),
            new THREE.MeshStandardMaterial({ color: 0xff0000 })
        );
        this.hero.position.y = 2;
        this.hero.castShadow = true;
        this.scene.add(this.hero);

        // Static Trees
        const treeGeo = new THREE.ConeGeometry(1, 4, 8);
        const treeMat = new THREE.MeshStandardMaterial({ color: 0x228b22 });
        const treePositions = [
            { x: 10, z: 10 }, { x: -15, z: 5 }, { x: 5, z: -20 },
            { x: -10, z: -15 }, { x: 20, z: 0 }, { x: -20, z: 20 }
        ];
        treePositions.forEach(pos => {
            const tree = new THREE.Mesh(treeGeo, treeMat);
            tree.position.set(pos.x, 2, pos.z);
            tree.castShadow = true;
            this.scene.add(tree);
        });

        // Click Marker
        const markerGeo = new THREE.RingGeometry(1, 1.2, 32);
        const markerMat = new THREE.MeshBasicMaterial({
            color: 0x00ff00,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0,
            depthWrite: false
        });
        this.clickMarker = new THREE.Mesh(markerGeo, markerMat);
        this.clickMarker.rotation.x = -Math.PI / 2;
        this.clickMarker.position.y = 0.2;
        this.scene.add(this.clickMarker);

        // Raycaster
        this.raycaster = new THREE.Raycaster();
        this.mouse = new THREE.Vector2();

        // Bindings
        this.handleResize = this.handleResize.bind(this);
        this.handleMouseDown = this.handleMouseDown.bind(this);
        this.handleContextMenu = this.handleContextMenu.bind(this);

        window.addEventListener('resize', this.handleResize);
        window.addEventListener('mousedown', this.handleMouseDown);
        window.addEventListener('contextmenu', this.handleContextMenu);

        this.animate();
    }

    private handleResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    private handleContextMenu(e: MouseEvent) {
        e.preventDefault();
    }

    private handleMouseDown(event: MouseEvent) {
        this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        if (event.button === 2) { // Right click
            this.raycaster.setFromCamera(this.mouse, this.camera);
            const intersects = this.raycaster.intersectObject(this.ground);

            if (intersects.length > 0) {
                const point = intersects[0].point;

                // Optimistic update
                store.dispatch(setTargetPosition({ x: point.x, z: point.z }));

                // Visual marker
                this.clickMarker.position.set(point.x, 0.2, point.z);
                this.clickMarker.scale.set(1, 1, 1);
                if (this.clickMarker.material instanceof THREE.MeshBasicMaterial) {
                    this.clickMarker.material.opacity = 1;
                }
                this.clickMarker.visible = true;

                // Simulate backend call
                mockService.sendMoveCommand(point.x, point.z);
            }
        }
    }

    private animate = () => {
        this.animationId = requestAnimationFrame(this.animate);

        const state = store.getState().game;
        const targetPos = state.targetPosition;

        // Click Marker Animation
        if (this.clickMarker.material instanceof THREE.MeshBasicMaterial && this.clickMarker.material.opacity > 0) {
            this.clickMarker.scale.x += 0.05;
            this.clickMarker.scale.y += 0.05;
            this.clickMarker.material.opacity -= 0.02;
            if (this.clickMarker.material.opacity <= 0) {
                this.clickMarker.visible = false;
            }
        }

        // Movement Logic
        if (targetPos) {
            const targetVec = new THREE.Vector3(targetPos.x, 2, targetPos.z);
            const direction = new THREE.Vector3().subVectors(targetVec, this.hero.position);
            const distance = direction.length();

            if (distance > 0.2) {
                direction.normalize();
                this.hero.lookAt(targetVec);
                this.hero.position.add(direction.multiplyScalar(0.4)); // Speed

                // Camera Follow
                const targetX = this.hero.position.x * 0.5;
                this.camera.position.x += (targetX - this.camera.position.x) * 0.1;
                this.camera.lookAt(this.hero.position.x, 0, this.hero.position.z);

                // Sync position back to store (throttled in real app, here every frame is fine for local)
                store.dispatch(setHeroPosition({ x: this.hero.position.x, z: this.hero.position.z }));
            } else {
                store.dispatch(setTargetPosition(null));
            }
        }

        this.renderer.render(this.scene, this.camera);
    }

    public dispose() {
        window.removeEventListener('resize', this.handleResize);
        window.removeEventListener('mousedown', this.handleMouseDown);
        window.removeEventListener('contextmenu', this.handleContextMenu);
        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.renderer.dispose();
    }
}
