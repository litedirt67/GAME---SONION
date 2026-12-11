import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { UserProfile, MatchRoom, MatchHistoryItem } from '../types';
import { soundManager } from '../utils/audio';
import { Trophy, RotateCcw, Home, Zap, ShieldAlert, Crosshair } from 'lucide-react';

interface GameCanvasProps {
  room: MatchRoom;
  user: UserProfile;
  onGameOver: (result: 'Win' | 'Loss', score: string, kills: number, deaths: number) => void;
  onReturnHome: () => void;
}

export const GameCanvas: React.FC<GameCanvasProps> = ({ room, user, onGameOver, onReturnHome }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const [playerHealth, setPlayerHealth] = useState(100);
  const [enemyHealth, setEnemyHealth] = useState(100);
  const [score, setScore] = useState({ player: 0, enemy: 0 });
  const [gameOverState, setGameOverState] = useState<'Win' | 'Loss' | null>(null);
  const [kills, setKills] = useState(0);
  const [deaths, setDeaths] = useState(0);

  const keysPressed = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Software WebGL detection
    const isSoftwareGl = (() => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030712);
    scene.fog = new THREE.FogExp2(0x030712, 0.015);

    const camera = new THREE.PerspectiveCamera(65, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 8, 14);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Studio Environment & Lighting
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xa855f7, 2.0);
    dirLight.position.set(20, 40, 20);
    dirLight.castShadow = !isSoftwareGl;
    scene.add(dirLight);

    const fillLight = new THREE.DirectionalLight(0x06b6d4, 1.2);
    fillLight.position.set(-20, 20, -20);
    scene.add(fillLight);

    // Arena Floor & Grid
    const floorSize = 120;
    const floorGeo = new THREE.PlaneGeometry(floorSize, floorSize, 30, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      roughness: 0.2,
      metalness: 0.8,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grid helper
    const gridHelper = new THREE.GridHelper(floorSize, 40, 0xa855f7, 0x1e293b);
    gridHelper.position.y = 0.05;
    scene.add(gridHelper);

    // Arena Perimeter Obstacles & Hologram Towers (3-12 part composite)
    const obstacleGroup = new THREE.Group();
    for (let i = 0; i < 12; i++) {
      const angle = (i / 12) * Math.PI * 2;
      const radius = 35;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      const pillarGeo = new THREE.BoxGeometry(3, 10, 3);
      const pillarMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x9333ea : 0x06b6d4,
        roughness: 0.3,
        metalness: 0.9,
        emissive: i % 2 === 0 ? 0x4c1d95 : 0x0e7490,
        emissiveIntensity: 0.5,
      });
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(x, 5, z);
      pillar.castShadow = true;
      obstacleGroup.add(pillar);
    }
    scene.add(obstacleGroup);

    // Player Hovercraft (Composite 3D Group)
    const playerGroup = new THREE.Group();
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.2, metalness: 0.9 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.1, metalness: 0.9, emissive: 0x0891b2, emissiveIntensity: 0.8 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.9, opacity: 0.8, transparent: true, roughness: 0.1, ior: 1.5 });

    // 1. Hull
    const hullMesh = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3, 4), hullMat);
    hullMesh.rotation.x = Math.PI / 2;
    hullMesh.position.y = 0.6;
    hullMesh.castShadow = true;
    playerGroup.add(hullMesh);

    // 2. Cockpit Canopy
    const canopyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 16), glassMat);
    canopyMesh.position.set(0, 0.9, -0.2);
    playerGroup.add(canopyMesh);

    // 3. Side Wings
    const wingGeo = new THREE.BoxGeometry(3.2, 0.2, 1.2);
    const wingMesh = new THREE.Mesh(wingGeo, accentMat);
    wingMesh.position.set(0, 0.5, 0.2);
    wingMesh.castShadow = true;
    playerGroup.add(wingMesh);

    playerGroup.position.set(0, 0, 15);
    scene.add(playerGroup);

    // Enemy / Bot Hovercraft
    const enemyGroup = new THREE.Group();
    const enemyHullMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.2, metalness: 0.9 });
    const enemyMesh = new THREE.Mesh(new THREE.ConeGeometry(1.2, 3, 4), enemyHullMat);
    enemyMesh.rotation.x = Math.PI / 2;
    enemyMesh.position.y = 0.6;
    enemyMesh.castShadow = true;
    enemyGroup.add(enemyMesh);
    enemyGroup.position.set(0, 0, -25);
    scene.add(enemyGroup);

    // Laser Projectiles Array
    const projectiles: { mesh: THREE.Mesh; velocity: THREE.Vector3; isPlayer: boolean }[] = [];

    // Keyboard Listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = true;
      if (e.code === 'Space') {
        // Shoot laser
        soundManager.playLaser();
        const pGeo = new THREE.CylinderGeometry(0.1, 0.1, 2, 8);
        const pMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
        const pMesh = new THREE.Mesh(pGeo, pMat);
        pMesh.rotation.x = Math.PI / 2;
        pMesh.position.copy(playerGroup.position);
        pMesh.position.y += 0.6;
        scene.add(pMesh);

        projectiles.push({
          mesh: pMesh,
          velocity: new THREE.Vector3(0, 0, -1.2),
          isPlayer: true,
        });
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Animation & Game Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const pPos = playerGroup.position;
    const ePos = enemyGroup.position;
    let pHealth = 100;
    let eHealth = 100;
    let pScore = 0;
    let eScore = 0;
    let currentKills = 0;
    let currentDeaths = 0;

    const tick = () => {
      animationFrameId = requestAnimationFrame(tick);
      const delta = clock.getDelta();

      // Player Movement (WASD / Arrows)
      const moveSpeed = 15 * delta;
      if (keysPressed.current['KeyW'] || keysPressed.current['ArrowUp']) pPos.z -= moveSpeed;
      if (keysPressed.current['KeyS'] || keysPressed.current['ArrowDown']) pPos.z += moveSpeed;
      if (keysPressed.current['KeyA'] || keysPressed.current['ArrowLeft']) pPos.x -= moveSpeed;
      if (keysPressed.current['KeyD'] || keysPressed.current['ArrowRight']) pPos.x += moveSpeed;

      // Clamp player inside arena
      pPos.x = Math.max(-30, Math.min(30, pPos.x));
      pPos.z = Math.max(-30, Math.min(30, pPos.z));

      // Camera Follows Player
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pPos.x, 4, delta);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, pPos.z + 10, 4, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, pPos.y + 7, 4, delta);
      camera.lookAt(pPos.x, pPos.y, pPos.z - 2);

      // Enemy Bot AI & shooting
      ePos.x += Math.sin(Date.now() * 0.002) * 0.1;
      ePos.z += Math.cos(Date.now() * 0.0015) * 0.05;

      // Random Enemy Shot
      if (Math.random() < 0.02) {
        const epGeo = new THREE.CylinderGeometry(0.1, 0.1, 2, 8);
        const epMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
        const epMesh = new THREE.Mesh(epGeo, epMat);
        epMesh.rotation.x = Math.PI / 2;
        epMesh.position.copy(ePos);
        scene.add(epMesh);

        projectiles.push({
          mesh: epMesh,
          velocity: new THREE.Vector3(0, 0, 0.8),
          isPlayer: false,
        });
      }

      // Update Projectiles
      for (let i = projectiles.length - 1; i >= 0; i--) {
        const proj = projectiles[i];
        proj.mesh.position.add(proj.velocity);

        // Check collision with enemy
        if (proj.isPlayer && proj.mesh.position.distanceTo(ePos) < 2.5) {
          scene.remove(proj.mesh);
          projectiles.splice(i, 1);
          eHealth -= 25;
          setEnemyHealth(Math.max(0, eHealth));
          soundManager.playExplosion();

          if (eHealth <= 0) {
            pScore += 1;
            currentKills += 1;
            setScore({ player: pScore, enemy: eScore });
            setKills(currentKills);
            soundManager.playVictory();
            eHealth = 100;
            setEnemyHealth(100);

            if (pScore >= 3) {
              setGameOverState('Win');
              onGameOver('Win', `${pScore} - ${eScore}`, currentKills, currentDeaths);
              return;
            }
          }
          continue;
        }

        // Check collision with player
        if (!proj.isPlayer && proj.mesh.position.distanceTo(pPos) < 2.5) {
          scene.remove(proj.mesh);
          projectiles.splice(i, 1);
          pHealth -= 20;
          setPlayerHealth(Math.max(0, pHealth));
          soundManager.playExplosion();

          if (pHealth <= 0) {
            eScore += 1;
            currentDeaths += 1;
            setScore({ player: pScore, enemy: eScore });
            setDeaths(currentDeaths);
            pHealth = 100;
            setPlayerHealth(100);

            if (eScore >= 3) {
              setGameOverState('Loss');
              onGameOver('Loss', `${pScore} - ${eScore}`, currentKills, currentDeaths);
              return;
            }
          }
          continue;
        }

        // Remove out-of-bounds
        if (Math.abs(proj.mesh.position.z) > 60 || Math.abs(proj.mesh.position.x) > 60) {
          scene.remove(proj.mesh);
          projectiles.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animationFrameId = requestAnimationFrame(tick);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-[calc(100vh-73px)] bg-slate-950 overflow-hidden">
      {/* 3D Canvas Mount */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-crosshair" />

      {/* Low-Occlusion HUD Overlay (pointer-events-none) */}
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 z-10">
        {/* Top HUD Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 p-3 bg-slate-900/80 border border-purple-500/30 rounded-2xl backdrop-blur-md">
            <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-xl object-cover border border-purple-400" />
            <div>
              <div className="text-sm font-bold text-white">{user.username}</div>
              <div className="flex items-center gap-2 text-xs text-purple-300">
                <span>HP: {playerHealth}%</span>
                <span>·</span>
                <span>Kills: {kills}</span>
              </div>
            </div>
            <div className="w-32 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-all duration-300" style={{ width: `${playerHealth}%` }} />
            </div>
          </div>

          {/* Score Header */}
          <div className="px-6 py-2.5 bg-slate-900/90 border border-purple-500/40 rounded-2xl backdrop-blur-md text-center shadow-xl">
            <div className="text-[10px] text-slate-400 uppercase tracking-widest">Match Score (First to 3)</div>
            <div className="text-2xl font-black text-white tracking-wider">
              <span className="text-purple-400">{score.player}</span> : <span className="text-rose-400">{score.enemy}</span>
            </div>
          </div>

          {/* Enemy HUD */}
          <div className="flex items-center gap-4 p-3 bg-slate-900/80 border border-rose-500/30 rounded-2xl backdrop-blur-md text-right">
            <div>
              <div className="text-sm font-bold text-white">AI Sentinel Rival</div>
              <div className="text-xs text-rose-300">Enemy HP: {enemyHealth}%</div>
            </div>
            <div className="w-32 h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <div className="h-full bg-gradient-to-r from-rose-500 to-orange-400 transition-all duration-300" style={{ width: `${enemyHealth}%` }} />
            </div>
          </div>
        </div>

        {/* Bottom Control Hint */}
        <div className="flex items-center justify-between">
          <div className="px-4 py-2 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-slate-300 backdrop-blur-md">
            <span className="font-semibold text-purple-400">WASD / Arrows</span>: Move Hovercraft &nbsp;·&nbsp; <span className="font-semibold text-cyan-400">SPACE</span>: Fire Laser Plasma
          </div>
          <div className="px-4 py-2 bg-slate-900/80 border border-slate-800 rounded-xl text-xs text-slate-300 backdrop-blur-md">
            Arena: <span className="text-purple-400 font-semibold">{room.arenaId}</span>
          </div>
        </div>
      </div>

      {/* Game Over / Victory Modal */}
      {gameOverState && (
        <div className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-purple-500/40 rounded-3xl p-8 text-center space-y-6 shadow-2xl">
            <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${gameOverState === 'Win' ? 'bg-purple-600/20 text-purple-400 border border-purple-500/40' : 'bg-rose-600/20 text-rose-400 border border-rose-500/40'}`}>
              <Trophy className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-black text-white">
                {gameOverState === 'Win' ? 'VICTORY IN THE ARENA!' : 'MATCH DEFEAT'}
              </h2>
              <p className="text-xs text-slate-400">
                {gameOverState === 'Win' ? 'You successfully dominated the enemy pilot and earned +24 Elo rating.' : 'Better luck next time pilot! Refine your tactics and try again.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 p-4 bg-slate-950 rounded-2xl border border-slate-800 text-left">
              <div>
                <div className="text-[10px] text-slate-400">Final Score</div>
                <div className="text-sm font-bold text-white">{score.player} - {score.enemy}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Eliminations</div>
                <div className="text-sm font-bold text-cyan-400">{kills} Kills / {deaths} Deaths</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  soundManager.playClick();
                  onReturnHome();
                }}
                className="flex items-center gap-2 px-5 py-3 text-xs font-semibold text-slate-300 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" /> Main Menu
              </button>
              <button
                onClick={() => {
                  soundManager.playClick();
                  window.location.reload();
                }}
                className="flex items-center gap-2 px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl hover:from-purple-500 hover:to-cyan-500 shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" /> Play Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
