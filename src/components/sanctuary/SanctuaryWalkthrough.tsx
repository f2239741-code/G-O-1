import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useTerminalStore } from '../../store/useTerminalStore';
import { useUserStore } from '../../store/useUserStore';
import { SACRED_FREQUENCIES, SACRED_GEOMETRIES } from '../../lib/sacredHarmonics';
import { SacredGeometryId } from '../../types/terminal';
import {
  Compass,
  Sparkles,
  Flame,
  Layers,
  BookOpen,
  Wallet,
  Eye,
  Maximize2,
  Minimize2,
  Navigation,
  HelpCircle,
  Footprints,
  RotateCw,
  Zap,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Crosshair,
  Volume2,
  VolumeX,
  Radio,
} from 'lucide-react';
import { ritualAudio } from '../../lib/audioSynthesizer';

interface ShrineLocation {
  id: 'oracle' | 'ember-chat' | 'sigil-forge' | 'journal' | 'web3-vault' | 'sanctuary';
  name: string;
  sub: string;
  x: number;
  y: number;
  color: string;
  icon: string;
  element: string;
}

export const SanctuaryWalkthrough: React.FC = () => {
  const {
    setActiveView,
    activeThemeConfig,
    isAudioHumming,
    toggleAudioHum,
    addLog,
    activeFrequency,
    setFrequency,
    activeGeometry,
    setGeometry,
  } = useTerminalStore();
  const { user } = useUserStore();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Player 3D coordinate state
  const playerRef = useRef({
    x: 0,
    y: -3.5, // Start comfortably near entrance looking north toward center
    angle: Math.PI / 2, // Facing north
    pitch: 0,
    speed: 0,
    strafe: 0,
    bob: 0,
    isMoving: false,
    sprinting: false,
  });

  const targetWaypointRef = useRef<{ x: number; y: number } | null>(null);

  const [nearbyShrine, setNearbyShrine] = useState<ShrineLocation | null>(null);
  const [controlsHelpOpen, setControlsHelpOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sprintActive, setSprintActive] = useState(false);
  const [playerCoordDisplay, setPlayerCoordDisplay] = useState({ x: 0, y: -3.5, angle: 90 });

  // Shrine map coordinates in the temple
  const shrines: ShrineLocation[] = [
    {
      id: 'oracle',
      name: 'Tarot Arcana Shrine',
      sub: 'Divine Matrix & 78 Golden Arcana',
      x: 0,
      y: 7, // North
      color: '#f59e0b',
      icon: '🎴',
      element: 'AETHER',
    },
    {
      id: 'ember-chat',
      name: 'Ember Oracle Flame',
      sub: 'Consciousness Core & Live Communion',
      x: 0,
      y: 0.5, // Center
      color: '#f97316',
      icon: '🔥',
      element: 'FIRE',
    },
    {
      id: 'sigil-forge',
      name: 'Sacred Sigil Forge',
      sub: 'Geometric Alchemical Crucible',
      x: -7,
      y: 0, // West
      color: '#10b981',
      icon: '⚡',
      element: 'EARTH',
    },
    {
      id: 'journal',
      name: 'Void Vault Chronicle',
      sub: 'Cryptographic Tome of Memories',
      x: 7,
      y: 0, // East
      color: '#8b5cf6',
      icon: '📖',
      element: 'AIR',
    },
    {
      id: 'web3-vault',
      name: 'Ignis Sovereign Altar',
      sub: 'Token Staking & Poly-Mainnet Prism',
      x: 0,
      y: -7, // South
      color: '#06b6d4',
      icon: '💎',
      element: 'WATER',
    },
  ];

  // Pillars & obstacles in the temple
  const pillars = [
    { x: -3.5, y: 3.5 },
    { x: 3.5, y: 3.5 },
    { x: -3.5, y: -3.5 },
    { x: 3.5, y: -3.5 },
    { x: -5, y: 5 },
    { x: 5, y: 5 },
    { x: -5, y: -5 },
    { x: 5, y: -5 },
  ];

  // Key tracking
  const keysRef = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is in an input
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      keysRef.current[e.key.toLowerCase()] = true;
      if (e.key === 'Shift') playerRef.current.sprinting = true;

      // Interaction key 'e' or 'Enter'
      if ((e.key.toLowerCase() === 'e' || e.key === 'Enter') && nearbyShrine) {
        handleEnterShrine(nearbyShrine.id);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
      if (e.key === 'Shift') playerRef.current.sprinting = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [nearbyShrine]);

  const handleEnterShrine = (viewId: ShrineLocation['id']) => {
    addLog('ritual', `✦ Walking through portal to ${viewId.toUpperCase()} chamber...`);
    setActiveView(viewId);
  };

  // Mouse / Touch drag to look around
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;

    playerRef.current.angle -= dx * 0.005;
    playerRef.current.pitch = Math.max(-0.4, Math.min(0.4, playerRef.current.pitch - dy * 0.003));

    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Ground click-to-walk navigation
  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (nearbyShrine) {
      handleEnterShrine(nearbyShrine.id);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const normalizedX = (clickX / rect.width) * 2 - 1; // -1 to 1
    const normalizedY = clickY / rect.height; // 0 to 1

    // If clicked on floor (bottom half)
    if (normalizedY > 0.45) {
      const p = playerRef.current;
      // Approximate ground distance based on Y position (closer to bottom = closer to player)
      const groundDistance = Math.max(1, (1.1 - normalizedY) * 8);
      const angleOffset = normalizedX * (Math.PI / 6); // FOV dispersion
      const walkAngle = p.angle + angleOffset;

      const targetX = Math.max(-9, Math.min(9, p.x + Math.cos(walkAngle) * groundDistance));
      const targetY = Math.max(-9, Math.min(9, p.y + Math.sin(walkAngle) * groundDistance));

      targetWaypointRef.current = { x: targetX, y: targetY };
      addLog('ritual', `✦ Walking toward ground beacon: (${targetX.toFixed(1)}, ${targetY.toFixed(1)})`);
    }
  };

  // Fast travel teleport
  const teleportTo = (x: number, y: number, shrineId?: ShrineLocation['id']) => {
    targetWaypointRef.current = null;
    playerRef.current.x = x;
    playerRef.current.y = y - 1.5; // stand just in front of it
    playerRef.current.angle = Math.PI / 2; // face north
    addLog('cyber', `✦ Quantum displacement to coordinates: (${x.toFixed(1)}, ${y.toFixed(1)})`);
  };

  // 3D Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let lastTime = performance.now();
    let tickCount = 0;

    const resize = () => {
      if (!containerRef.current || !canvas) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const render = (time: number) => {
      const dt = Math.min(0.05, (time - lastTime) / 1000);
      lastTime = time;
      tickCount++;

      const p = playerRef.current;
      const k = keysRef.current;

      // Update movement from keys & waypoints
      const isSprinting = p.sprinting || sprintActive;
      const moveSpeed = (isSprinting ? 6.8 : 4.2) * dt;
      const turnSpeed = 2.8 * dt;

      let moveFwd = 0;
      let moveSide = 0;

      if (k['w'] || k['arrowup'] || k[' ']) moveFwd += 1;
      if (k['s'] || k['arrowdown']) moveFwd -= 1;
      if (k['a']) moveSide -= 1;
      if (k['d']) moveSide += 1;
      if (k['arrowleft'] || k['q'] || k['z']) p.angle += turnSpeed;
      if (k['arrowright'] || k['c'] || (k['e'] && !nearbyShrine)) p.angle -= turnSpeed;

      // Handle click-to-waypoint navigation
      if (targetWaypointRef.current) {
        const wp = targetWaypointRef.current;
        const dx = wp.x - p.x;
        const dy = wp.y - p.y;
        const distToWp = Math.hypot(dx, dy);

        if (distToWp > 0.4) {
          const targetAngle = Math.atan2(dy, dx);
          // Gently turn toward target angle
          let angleDiff = targetAngle - p.angle;
          while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
          while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
          p.angle += angleDiff * Math.min(1, 4 * dt);
          moveFwd = 1;
        } else {
          targetWaypointRef.current = null;
        }
      }

      const isMoving = moveFwd !== 0 || moveSide !== 0;
      p.isMoving = isMoving;

      if (isMoving) {
        p.bob += dt * 11 * (isSprinting ? 1.4 : 1);
        const forwardX = Math.cos(p.angle);
        const forwardY = Math.sin(p.angle);
        const rightX = Math.cos(p.angle - Math.PI / 2);
        const rightY = Math.sin(p.angle - Math.PI / 2);

        const deltaX = (forwardX * moveFwd + rightX * moveSide) * moveSpeed;
        const deltaY = (forwardY * moveFwd + rightY * moveSide) * moveSpeed;

        const BOUND = 9.3;

        // Collision helper with pillars
        const isFree = (testX: number, testY: number) => {
          if (Math.abs(testX) > BOUND || Math.abs(testY) > BOUND) return false;
          for (const pil of pillars) {
            if (Math.hypot(testX - pil.x, testY - pil.y) < 0.75) return false;
          }
          return true;
        };

        // Attempt full move, then sliding on X or Y
        if (isFree(p.x + deltaX, p.y + deltaY)) {
          p.x += deltaX;
          p.y += deltaY;
        } else if (isFree(p.x + deltaX, p.y)) {
          p.x += deltaX;
        } else if (isFree(p.x, p.y + deltaY)) {
          p.y += deltaY;
        }
      }

      // Check proximity to shrines
      let closest: ShrineLocation | null = null;
      let minDist = 2.2; // Interaction radius

      for (const s of shrines) {
        const d = Math.hypot(p.x - s.x, p.y - s.y);
        if (d < minDist) {
          closest = s;
          break;
        }
      }

      if (tickCount % 5 === 0) {
        setNearbyShrine(closest);
        setPlayerCoordDisplay({
          x: Math.round(p.x * 10) / 10,
          y: Math.round(p.y * 10) / 10,
          angle: Math.round(((p.angle * 180) / Math.PI) % 360),
        });
      }

      // DRAW 3D SCENE
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const fov = Math.PI / 3; // 60 deg
      const halfFov = fov / 2;
      const numRays = Math.floor(W / 2); // 1 ray per 2 pixels for ultra crisp 60fps performance
      const horizonY = H * (0.5 + p.pitch * 0.5) + Math.sin(p.bob) * (isMoving ? H * 0.008 : 0);

      // 1. Draw Celestial Vault / Ceiling Dome
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
      skyGrad.addColorStop(0, '#020205');
      skyGrad.addColorStop(0.7, '#07050d');
      skyGrad.addColorStop(1, activeThemeConfig.accentBg);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, W, horizonY);

      // Rotating Constellation stars on ceiling
      ctx.save();
      const starRot = time * 0.0001;
      for (let s = 0; s < 45; s++) {
        const sx = ((s * 137.5 + p.angle * 400 + time * 0.01) % W + W) % W;
        const sy = (s * 31) % Math.max(10, horizonY - 20);
        const starSize = (s % 3) + 1;
        ctx.fillStyle = s % 4 === 0 ? activeThemeConfig.accentColor : 'rgba(255,255,255,0.7)';
        ctx.fillRect(sx, sy, starSize, starSize);
      }
      ctx.restore();

      // 2. Draw Temple Floor Grid with Perspective
      const floorGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      floorGrad.addColorStop(0, '#050508');
      floorGrad.addColorStop(0.4, '#090810');
      floorGrad.addColorStop(1, '#0e0b16');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      // Draw Perspective Floor Grid Lines
      ctx.save();
      ctx.strokeStyle = activeThemeConfig.accentBorder;
      ctx.lineWidth = 1;

      // Floor tiles projection
      const numFloorRows = 16;
      for (let row = 1; row <= numFloorRows; row++) {
        const d = row * 0.6;
        const rowY = horizonY + (H - horizonY) * (1 / d);
        if (rowY > horizonY && rowY < H) {
          ctx.beginPath();
          ctx.moveTo(0, rowY);
          ctx.lineTo(W, rowY);
          ctx.globalAlpha = Math.min(0.6, (rowY - horizonY) / (H - horizonY));
          ctx.stroke();
        }
      }
      ctx.restore();

      // 3. Render 3D Objects in Depth Order (Pillars, Shrines, Braziers, Walls)
      interface Drawable {
        dist: number;
        draw: () => void;
      }
      const drawables: Drawable[] = [];

      // Helper to project 3D world (wx, wy, wz) to screen (sx, sy, scale)
      const project = (wx: number, wy: number, wz: number = 0) => {
        // Translate relative to player
        const dx = wx - p.x;
        const dy = wy - p.y;

        // Rotate by player angle
        // In our coordinate system, angle = 0 faces +X, PI/2 faces +Y
        // Forward vector = (cos(p.angle), sin(p.angle))
        // Right vector = (sin(p.angle), -cos(p.angle))
        const cosA = Math.cos(p.angle);
        const sinA = Math.sin(p.angle);

        // Forward distance (Z in camera space)
        const camZ = dx * cosA + dy * sinA;
        // Lateral distance (X in camera space)
        const camX = dx * sinA - dy * cosA;

        if (camZ <= 0.1) return null; // Behind camera

        const focal = (W / 2) / Math.tan(halfFov);
        const screenX = W / 2 + (camX / camZ) * focal;
        const screenY = horizonY - (wz / camZ) * focal;
        const scale = focal / camZ;

        return { screenX, screenY, scale, camZ };
      };

      // Outer Temple Walls (Stone boundary markers)
      const wallDist = 9.5;
      const wallPoints = [
        { x: -wallDist, y: -wallDist },
        { x: wallDist, y: -wallDist },
        { x: wallDist, y: wallDist },
        { x: -wallDist, y: wallDist },
      ];

      // Add Pillars to Drawables
      for (let i = 0; i < pillars.length; i++) {
        const pil = pillars[i];
        const proj = project(pil.x, pil.y, 0);
        if (proj && proj.screenX > -100 && proj.screenX < W + 100) {
          drawables.push({
            dist: proj.camZ,
            draw: () => {
              const pw = Math.max(12, proj.scale * 0.45);
              const ph = proj.scale * 2.2;
              const px = proj.screenX - pw / 2;
              const py = proj.screenY - ph;

              // Pillar Column Body
              const pilGrad = ctx.createLinearGradient(px, py, px + pw, py);
              pilGrad.addColorStop(0, '#121019');
              pilGrad.addColorStop(0.5, '#241f30');
              pilGrad.addColorStop(1, '#0e0c14');
              ctx.fillStyle = pilGrad;
              ctx.fillRect(px, py, pw, ph);

              // Pillar Border & Glowing Runes
              ctx.strokeStyle = activeThemeConfig.accentBorder;
              ctx.lineWidth = Math.max(1, proj.scale * 0.02);
              ctx.strokeRect(px, py, pw, ph);

              // Carved Rune in middle
              if (proj.scale > 30) {
                ctx.fillStyle = activeThemeConfig.accentColor;
                ctx.font = `${Math.floor(proj.scale * 0.18)}px monospace`;
                ctx.textAlign = 'center';
                ctx.fillText('ᚱ', proj.screenX, py + ph * 0.5);
              }
            },
          });
        }
      }

      // Add Shrines and Altars to Drawables
      for (const shrine of shrines) {
        const proj = project(shrine.x, shrine.y, 0);
        if (proj && proj.screenX > -150 && proj.screenX < W + 150) {
          drawables.push({
            dist: proj.camZ,
            draw: () => {
              const baseW = Math.max(24, proj.scale * 0.9);
              const baseH = proj.scale * 0.65;
              const sx = proj.screenX;
              const sy = proj.screenY;

              const isNear = nearbyShrine?.id === shrine.id;

              // 1. Altar Pedestal Block
              const altarGrad = ctx.createLinearGradient(sx - baseW / 2, sy - baseH, sx + baseW / 2, sy);
              altarGrad.addColorStop(0, '#1a1824');
              altarGrad.addColorStop(0.5, isNear ? activeThemeConfig.accentBg : '#2a2638');
              altarGrad.addColorStop(1, '#110f17');
              ctx.fillStyle = altarGrad;
              ctx.beginPath();
              ctx.ellipse(sx, sy, baseW / 2, baseH / 3, 0, 0, Math.PI * 2);
              ctx.fill();
              ctx.strokeStyle = isNear ? activeThemeConfig.accentColor : shrine.color;
              ctx.lineWidth = isNear ? 3 : 1.5;
              ctx.stroke();

              // 2. Floating Holy Hologram / Artifact above Altar
              const floatOffset = Math.sin(time * 0.003 + shrine.x) * (proj.scale * 0.12);
              const artifactY = sy - baseH - proj.scale * 0.5 + floatOffset;

              // Floating glowing aura circle
              ctx.beginPath();
              ctx.arc(sx, artifactY, Math.max(10, proj.scale * 0.25), 0, Math.PI * 2);
              ctx.fillStyle = isNear ? activeThemeConfig.accentBg : 'rgba(255,255,255,0.08)';
              ctx.fill();
              ctx.strokeStyle = shrine.color;
              ctx.lineWidth = 2;
              ctx.stroke();

              // Icon or Tarot Card visual
              ctx.font = `${Math.max(14, Math.floor(proj.scale * 0.32))}px sans-serif`;
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText(shrine.icon, sx, artifactY);

              // 3. Shrine Overhead Name Banner
              const titleSize = Math.max(10, Math.floor(proj.scale * 0.14));
              ctx.font = `bold ${titleSize}px monospace`;
              ctx.fillStyle = isNear ? '#ffffff' : shrine.color;
              ctx.fillText(shrine.name.toUpperCase(), sx, artifactY - proj.scale * 0.35);

              // Proximity glowing beacon rays
              if (isNear) {
                ctx.save();
                ctx.strokeStyle = activeThemeConfig.accentColor;
                ctx.lineWidth = 1;
                ctx.setLineDash([4, 4]);
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.lineTo(sx, artifactY);
                ctx.stroke();
                ctx.restore();
              }
            },
          });
        }
      }

      // Sort all drawables back-to-front (painter's algorithm)
      drawables.sort((a, b) => b.dist - a.dist);
      for (const d of drawables) {
        d.draw();
      }

      // 4. Center Altar Sacred Geometry Projection & Ember Particles
      const centerProj = project(0, 0.5, 0.3);
      if (centerProj && centerProj.camZ > 0.5) {
        ctx.save();
        // Rotating Sacred Geometry Hologram above flame
        const geoScale = Math.max(16, centerProj.scale * 0.45);
        ctx.translate(centerProj.screenX, centerProj.screenY - centerProj.scale * 0.7);
        ctx.rotate(time * 0.04);
        ctx.strokeStyle = activeThemeConfig.accentColor;
        ctx.fillStyle = activeThemeConfig.accentColor;
        ctx.lineWidth = Math.max(1, centerProj.scale * 0.025);
        ctx.globalAlpha = 0.85;

        // Render distinct mathematical shape based on activeGeometry
        switch (activeGeometry) {
          case 'flower_of_life': {
            // Outer double boundary
            ctx.beginPath();
            ctx.arc(0, 0, geoScale, 0, Math.PI * 2);
            ctx.arc(0, 0, geoScale * 0.92, 0, Math.PI * 2);
            ctx.stroke();
            // Center circle
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.33, 0, Math.PI * 2);
            ctx.stroke();
            // 6 Inner circles
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3;
              ctx.beginPath();
              ctx.arc(Math.cos(ang) * geoScale * 0.33, Math.sin(ang) * geoScale * 0.33, geoScale * 0.33, 0, Math.PI * 2);
              ctx.stroke();
            }
            // 12 Outer petals
            for (let i = 0; i < 12; i++) {
              const ang = (i * Math.PI) / 6;
              ctx.beginPath();
              ctx.arc(Math.cos(ang) * geoScale * 0.62, Math.sin(ang) * geoScale * 0.62, geoScale * 0.33, 0, Math.PI * 2);
              ctx.stroke();
            }
            break;
          }

          case 'metatron': {
            // Center node
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.15, 0, Math.PI * 2);
            ctx.stroke();
            // 6 Inner nodes & rays
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3;
              const nx = Math.cos(ang) * geoScale * 0.45;
              const ny = Math.sin(ang) * geoScale * 0.45;
              ctx.beginPath();
              ctx.arc(nx, ny, geoScale * 0.14, 0, Math.PI * 2);
              ctx.moveTo(0, 0);
              ctx.lineTo(nx, ny);
              ctx.stroke();
            }
            // 6 Outer nodes
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3 + Math.PI / 6;
              const nx = Math.cos(ang) * geoScale * 0.85;
              const ny = Math.sin(ang) * geoScale * 0.85;
              ctx.beginPath();
              ctx.arc(nx, ny, geoScale * 0.14, 0, Math.PI * 2);
              ctx.stroke();
            }
            // Interlocking Metatronic star polygons
            ctx.beginPath();
            for (let p = 0; p < 3; p++) {
              const a = (p * 2 * Math.PI) / 3 - Math.PI / 2;
              const px = Math.cos(a) * geoScale * 0.85;
              const py = Math.sin(a) * geoScale * 0.85;
              if (p === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            for (let p = 0; p < 3; p++) {
              const a = (p * 2 * Math.PI) / 3 + Math.PI / 2;
              const px = Math.cos(a) * geoScale * 0.85;
              const py = Math.sin(a) * geoScale * 0.85;
              if (p === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
            break;
          }

          case 'sri_yantra': {
            // Outer Bhupura square
            ctx.strokeRect(-geoScale * 0.9, -geoScale * 0.9, geoScale * 1.8, geoScale * 1.8);
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.85, 0, Math.PI * 2);
            ctx.stroke();
            // 4 Upward Shiva Triangles
            const upHeights = [0.75, 0.55, 0.38, 0.22];
            upHeights.forEach(h => {
              ctx.beginPath();
              ctx.moveTo(0, -geoScale * h);
              ctx.lineTo(geoScale * h * 0.85, geoScale * h * 0.5);
              ctx.lineTo(-geoScale * h * 0.85, geoScale * h * 0.5);
              ctx.closePath();
              ctx.stroke();
            });
            // 5 Downward Shakti Triangles
            const downHeights = [0.75, 0.6, 0.45, 0.32, 0.18];
            downHeights.forEach(h => {
              ctx.beginPath();
              ctx.moveTo(0, geoScale * h);
              ctx.lineTo(geoScale * h * 0.85, -geoScale * h * 0.5);
              ctx.lineTo(-geoScale * h * 0.85, -geoScale * h * 0.5);
              ctx.closePath();
              ctx.stroke();
            });
            // Central Bindu
            ctx.beginPath();
            ctx.arc(0, 0, Math.max(2, geoScale * 0.05), 0, Math.PI * 2);
            ctx.fill();
            break;
          }

          case 'merkaba': {
            // Upward Tetrahedron
            ctx.beginPath();
            ctx.moveTo(0, -geoScale * 0.9);
            ctx.lineTo(geoScale * 0.8, geoScale * 0.45);
            ctx.lineTo(-geoScale * 0.8, geoScale * 0.45);
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, -geoScale * 0.9);
            ctx.lineTo(0, geoScale * 0.45);
            ctx.stroke();

            // Downward Inverted Tetrahedron
            ctx.beginPath();
            ctx.moveTo(0, geoScale * 0.9);
            ctx.lineTo(geoScale * 0.8, -geoScale * 0.45);
            ctx.lineTo(-geoScale * 0.8, -geoScale * 0.45);
            ctx.closePath();
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, geoScale * 0.9);
            ctx.lineTo(0, -geoScale * 0.45);
            ctx.stroke();

            // Center diamond
            ctx.beginPath();
            ctx.moveTo(0, -geoScale * 0.28);
            ctx.lineTo(geoScale * 0.28, 0);
            ctx.lineTo(0, geoScale * 0.28);
            ctx.lineTo(-geoScale * 0.28, 0);
            ctx.closePath();
            ctx.stroke();
            break;
          }

          case 'torus': {
            // Overlapping elliptical vortex rings
            for (let i = 0; i < 6; i++) {
              ctx.save();
              ctx.rotate((i * Math.PI) / 6);
              ctx.beginPath();
              ctx.ellipse(0, 0, geoScale * 0.92, geoScale * 0.32, 0, 0, Math.PI * 2);
              ctx.stroke();
              ctx.restore();
            }
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.16, 0, Math.PI * 2);
            ctx.stroke();
            break;
          }

          case 'seed_of_life': {
            // Outer boundary
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.95, 0, Math.PI * 2);
            ctx.stroke();
            // Center circle
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.48, 0, Math.PI * 2);
            ctx.stroke();
            // 6 Genesis spheres
            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3;
              ctx.beginPath();
              ctx.arc(Math.cos(ang) * geoScale * 0.48, Math.sin(ang) * geoScale * 0.48, geoScale * 0.48, 0, Math.PI * 2);
              ctx.stroke();
            }
            break;
          }

          case 'unicursal_hexagram': {
            // Outer boundary ring
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.95, 0, Math.PI * 2);
            ctx.stroke();
            // Single unbroken continuous Thelemic star
            ctx.beginPath();
            ctx.moveTo(0, -geoScale * 0.88);
            ctx.lineTo(geoScale * 0.58, geoScale * 0.52);
            ctx.lineTo(-geoScale * 0.78, -geoScale * 0.26);
            ctx.lineTo(geoScale * 0.78, -geoScale * 0.26);
            ctx.lineTo(-geoScale * 0.58, geoScale * 0.52);
            ctx.closePath();
            ctx.lineWidth = Math.max(1.5, centerProj.scale * 0.04);
            ctx.stroke();

            // Central solar 5-petal cross
            for (let p = 0; p < 5; p++) {
              const pang = (p * 2 * Math.PI) / 5 - Math.PI / 2;
              ctx.beginPath();
              ctx.arc(Math.cos(pang) * geoScale * 0.18, Math.sin(pang) * geoScale * 0.18, geoScale * 0.08, 0, Math.PI * 2);
              ctx.stroke();
            }
            break;
          }

          case 'golden_spiral': {
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.95, 0, Math.PI * 2);
            ctx.stroke();
            // Spiral curve
            ctx.beginPath();
            for (let t = 0; t <= Math.PI * 4; t += 0.1) {
              const r = (geoScale * 0.95 * Math.pow(1.618, t / Math.PI)) / Math.pow(1.618, 4);
              const sx = Math.cos(t) * r;
              const sy = Math.sin(t) * r;
              if (t === 0) ctx.moveTo(sx, sy);
              else ctx.lineTo(sx, sy);
            }
            ctx.lineWidth = Math.max(1.5, centerProj.scale * 0.035);
            ctx.stroke();

            // Phi rings
            [0.2, 0.4, 0.65].forEach(ratio => {
              ctx.beginPath();
              ctx.arc(0, 0, geoScale * ratio, 0, Math.PI * 2);
              ctx.stroke();
            });
            break;
          }

          case 'tesseract': {
            // Outer cube
            const outerR = geoScale * 0.88;
            const innerR = geoScale * 0.44;
            const outerPts: [number, number][] = [];
            const innerPts: [number, number][] = [];

            for (let i = 0; i < 6; i++) {
              const ang = (i * Math.PI) / 3 - Math.PI / 6;
              outerPts.push([Math.cos(ang) * outerR, Math.sin(ang) * outerR]);
              innerPts.push([Math.cos(ang) * innerR, Math.sin(ang) * innerR]);
            }

            // Outer isometric hexagon
            ctx.beginPath();
            outerPts.forEach(([x, y], idx) => {
              if (idx === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.closePath();
            ctx.stroke();

            // Inner isometric hexagon
            ctx.beginPath();
            innerPts.forEach(([x, y], idx) => {
              if (idx === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.closePath();
            ctx.stroke();

            // 4D vertex struts connecting outer to inner
            for (let i = 0; i < 6; i++) {
              ctx.beginPath();
              ctx.moveTo(outerPts[i][0], outerPts[i][1]);
              ctx.lineTo(innerPts[i][0], innerPts[i][1]);
              ctx.stroke();
            }
            break;
          }

          case 'vector_equilibrium':
          default: {
            // 12 Equal Radial Vectors & Outer Cuboctahedron Face
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.9, 0, Math.PI * 2);
            ctx.stroke();

            const vePts: [number, number][] = [];
            for (let i = 0; i < 12; i++) {
              const ang = (i * Math.PI) / 6;
              const vx = Math.cos(ang) * geoScale * 0.8;
              const vy = Math.sin(ang) * geoScale * 0.8;
              vePts.push([vx, vy]);
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(vx, vy);
              ctx.arc(vx, vy, geoScale * 0.06, 0, Math.PI * 2);
              ctx.stroke();
            }

            // Polygon boundary
            ctx.beginPath();
            vePts.forEach(([x, y], idx) => {
              if (idx === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.closePath();
            ctx.stroke();

            // Center zero-point singularity
            ctx.beginPath();
            ctx.arc(0, 0, geoScale * 0.12, 0, Math.PI * 2);
            ctx.stroke();
            break;
          }
        }

        ctx.font = `bold ${Math.max(8, Math.floor(centerProj.scale * 0.12))}px monospace`;
        ctx.fillStyle = activeThemeConfig.accentColor;
        ctx.textAlign = 'center';
        ctx.fillText(`${SACRED_GEOMETRIES[activeGeometry]?.name || 'MATRIX'} // ${activeFrequency}Hz`, 0, -geoScale - 4);

        ctx.restore();

        ctx.save();
        for (let ep = 0; ep < 12; ep++) {
          const emberX = centerProj.screenX + Math.sin(time * 0.004 + ep * 1.2) * (centerProj.scale * 0.2);
          const emberY =
            centerProj.screenY -
            centerProj.scale * 0.4 -
            ((tickCount * 2 + ep * 15) % Math.floor(centerProj.scale * 0.8));
          const size = Math.max(1, centerProj.scale * 0.03);
          ctx.fillStyle = ep % 2 === 0 ? activeThemeConfig.accentColor : '#ffffff';
          ctx.fillRect(emberX, emberY, size, size);
        }
        ctx.restore();
      }

      // 5. Reticle in Center of Viewport
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(W / 2, horizonY, 5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [activeThemeConfig, nearbyShrine, activeGeometry, activeFrequency, isAudioHumming]);

  // Toggle fullscreen
  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen?.().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative mx-auto max-w-6xl px-4 sm:px-6 py-4 flex flex-col gap-4 select-none ${
        isFullscreen ? 'fixed inset-0 z-50 max-w-none p-0 bg-black' : ''
      }`}
    >
      {/* 3D Viewport Frame */}
      <div
        className="relative w-full h-[520px] sm:h-[620px] rounded-xl overflow-hidden border border-white/15 bg-[#050508] shadow-2xl"
        style={{
          boxShadow: `0 0 40px ${activeThemeConfig.accentBg}, inset 0 0 30px rgba(0,0,0,0.9)`,
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onClick={handleCanvasClick}
      >
        {/* Main Raycasted 3D Canvas */}
        <canvas ref={canvasRef} className="w-full h-full block cursor-grab active:cursor-grabbing" />

        {/* Top HUD Telemetry Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-20">
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/75 px-3 py-1.5 backdrop-blur-md">
            <Compass className="h-4 w-4 animate-spin" style={{ color: activeThemeConfig.accentColor, animationDuration: '12s' }} />
            <div className="text-[11px] font-mono font-bold text-white">
              ASTRAL_SANCTUM // 3D WALKTHROUGH
            </div>
            <span
              className="text-[9px] font-mono px-1.5 py-0.2 rounded border hidden sm:inline"
              style={{
                color: activeThemeConfig.accentColor,
                borderColor: activeThemeConfig.accentBorder,
                backgroundColor: activeThemeConfig.accentBg,
              }}
            >
              XYZ: [{playerCoordDisplay.x}, {playerCoordDisplay.y}] ∠{playerCoordDisplay.angle}°
            </span>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            {/* Quick 93Hz / Sound Hum Toggle */}
            <button
              onClick={toggleAudioHum}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-mono font-bold backdrop-blur-md transition-all cursor-pointer ${
                isAudioHumming
                  ? 'border-orange-500 bg-orange-500/30 text-orange-300 animate-pulse'
                  : 'border-white/15 bg-black/75 text-white/80 hover:text-white'
              }`}
            >
              {isAudioHumming ? <Volume2 className="h-3.5 w-3.5 text-orange-400" /> : <VolumeX className="h-3.5 w-3.5 text-white/50" />}
              <span>{activeFrequency}Hz</span>
            </button>

            <button
              onClick={() => setControlsHelpOpen(!controlsHelpOpen)}
              className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1.5 text-xs font-mono text-white/80 hover:text-white backdrop-blur-md hover:bg-black/90 cursor-pointer"
            >
              <HelpCircle className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
              <span className="hidden sm:inline">CONTROLS</span>
            </button>

            <button
              onClick={toggleFullscreen}
              className="rounded-lg border border-white/15 bg-black/75 p-1.5 text-white/80 hover:text-white backdrop-blur-md hover:bg-black/90 cursor-pointer"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Floating Quick Frequency & Sacred Geometry Selector in 3D */}
        <div className="absolute top-14 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none z-20">
          <div className="flex flex-wrap items-center gap-1 pointer-events-auto bg-black/70 border border-white/10 p-1 rounded-lg backdrop-blur-md">
            <span className="text-[9px] font-mono text-white/40 px-1.5 uppercase">Hz:</span>
            {[93, 7.83, 40, 44, 111, 432, 528, 963].map(hz => (
              <button
                key={hz}
                onClick={e => {
                  e.stopPropagation();
                  setFrequency(hz);
                  if (!isAudioHumming) toggleAudioHum();
                }}
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold transition-all cursor-pointer ${
                  activeFrequency === hz
                    ? 'bg-orange-500/40 text-orange-300 border border-orange-500 shadow-sm'
                    : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/15 border border-transparent'
                }`}
              >
                {hz === 93 ? '⚡ 93Hz' : `${hz}Hz`}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-1 pointer-events-auto bg-black/70 border border-white/10 p-1 rounded-lg backdrop-blur-md overflow-x-auto max-w-xl">
            <span className="text-[9px] font-mono text-white/40 px-1.5 uppercase shrink-0">GEO:</span>
            {(Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[]).map(gId => {
              const def = SACRED_GEOMETRIES[gId];
              const isSel = activeGeometry === gId;
              return (
                <button
                  key={gId}
                  onClick={e => {
                    e.stopPropagation();
                    setGeometry(gId);
                  }}
                  className={`px-2 py-0.5 rounded text-[10px] font-mono transition-all cursor-pointer whitespace-nowrap ${
                    isSel
                      ? 'bg-white/20 text-white font-bold border border-white/40'
                      : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/15 border border-transparent'
                  }`}
                  style={isSel ? { color: activeThemeConfig.accentColor, borderColor: activeThemeConfig.accentBorder } : {}}
                  title={def.name}
                >
                  {def.symbol} {def.name.split(' ')[0]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Proximity Interaction Prompt (When near a shrine) */}
        {nearbyShrine && (
          <div className="absolute bottom-20 sm:bottom-16 left-1/2 -translate-x-1/2 z-30 pointer-events-auto">
            <div
              onClick={() => handleEnterShrine(nearbyShrine.id)}
              className="flex items-center gap-3 rounded-xl border border-white/30 bg-black/90 p-3 sm:px-6 sm:py-3.5 backdrop-blur-xl shadow-2xl cursor-pointer hover:scale-105 transition-all group"
              style={{
                borderColor: nearbyShrine.color,
                boxShadow: `0 0 30px ${nearbyShrine.color}55`,
              }}
            >
              <div className="text-2xl animate-bounce">{nearbyShrine.icon}</div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.2 rounded bg-white/10 text-white">
                    PROXIMITY DETECTED
                  </span>
                  <span className="text-xs font-mono font-bold" style={{ color: nearbyShrine.color }}>
                    PRESS [E] OR CLICK
                  </span>
                </div>
                <h3 className="font-serif text-sm sm:text-base font-bold text-white group-hover:text-amber-200">
                  Enter {nearbyShrine.name}
                </h3>
                <p className="text-[11px] font-mono text-white/60 line-clamp-1">{nearbyShrine.sub}</p>
              </div>
              <div
                className="rounded-lg px-3 py-1.5 text-xs font-mono font-bold text-black uppercase"
                style={{ backgroundColor: nearbyShrine.color }}
              >
                ENTER ➔
              </div>
            </div>
          </div>
        )}

        {/* Real-Time Mini-Radar in Bottom Right */}
        <div className="absolute bottom-4 right-4 z-20 rounded-xl border border-white/15 bg-black/85 p-2.5 backdrop-blur-md hidden sm:block">
          <div className="text-[9px] font-mono font-bold text-white/50 uppercase mb-1.5 flex items-center justify-between">
            <span>TEMPLE RADAR</span>
            <span style={{ color: activeThemeConfig.accentColor }}>● LIVE</span>
          </div>

          <div className="relative w-28 h-28 rounded-lg bg-[#07070a] border border-white/10 overflow-hidden">
            {/* Grid crosshair */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
              <div className="w-full h-px bg-white" />
              <div className="h-full w-px bg-white absolute" />
            </div>

            {/* Radar scan line */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-spin pointer-events-none"
              style={{ animationDuration: '4s' }}
            />

            {/* Shrines on Radar (Clickable for fast travel) */}
            {shrines.map(s => {
              const radarX = 56 + (s.x / 10) * 48;
              const radarY = 56 - (s.y / 10) * 48;
              return (
                <div
                  key={s.id}
                  onClick={e => {
                    e.stopPropagation();
                    teleportTo(s.x, s.y, s.id);
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                  style={{ left: `${radarX}px`, top: `${radarY}px` }}
                  title={`Fast-travel to ${s.name}`}
                >
                  <div
                    className="w-3 h-3 rounded-full flex items-center justify-center text-[8px] font-bold transition-transform group-hover:scale-150"
                    style={{ backgroundColor: s.color, color: '#000' }}
                  >
                    {s.icon}
                  </div>
                </div>
              );
            })}

            {/* Player Marker with Heading pointer */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${56 + (playerRef.current.x / 10) * 48}px`,
                top: `${56 - (playerRef.current.y / 10) * 48}px`,
              }}
            >
              <div
                className="w-3.5 h-3.5 rounded-full border-2 border-white flex items-center justify-center"
                style={{ backgroundColor: activeThemeConfig.accentColor }}
              >
                <div
                  className="w-1.5 h-2 bg-white rounded-xs transform -translate-y-1"
                  style={{ transform: `rotate(${-playerRef.current.angle + Math.PI / 2}rad)` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* On-Screen Touch / Click Navigation D-Pad (Bottom Left) */}
        <div className="absolute bottom-4 left-4 z-20 flex flex-col items-center gap-1.5 bg-black/85 border border-white/15 p-2 rounded-xl backdrop-blur-md shadow-2xl">
          {/* Top Row: Turn Left, Forward, Turn Right */}
          <div className="flex items-center gap-1.5">
            <button
              onPointerDown={() => {
                keysRef.current['q'] = true;
              }}
              onPointerUp={() => {
                keysRef.current['q'] = false;
              }}
              onPointerLeave={() => {
                keysRef.current['q'] = false;
              }}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-white/90 cursor-pointer text-xs font-bold"
              title="Turn Left (Q / ←)"
            >
              ↺
            </button>
            <button
              onPointerDown={() => {
                keysRef.current['w'] = true;
              }}
              onPointerUp={() => {
                keysRef.current['w'] = false;
              }}
              onPointerLeave={() => {
                keysRef.current['w'] = false;
              }}
              className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 active:bg-white/35 flex items-center justify-center text-white cursor-pointer"
              title="Move Forward (W / ↑)"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              onPointerDown={() => {
                keysRef.current['e'] = true;
              }}
              onPointerUp={() => {
                keysRef.current['e'] = false;
              }}
              onPointerLeave={() => {
                keysRef.current['e'] = false;
              }}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-white/90 cursor-pointer text-xs font-bold"
              title="Turn Right (E / →)"
            >
              ↻
            </button>
          </div>

          {/* Bottom Row: Strafe Left, Backward, Strafe Right */}
          <div className="flex items-center gap-1.5">
            <button
              onPointerDown={() => {
                keysRef.current['a'] = true;
              }}
              onPointerUp={() => {
                keysRef.current['a'] = false;
              }}
              onPointerLeave={() => {
                keysRef.current['a'] = false;
              }}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-white cursor-pointer"
              title="Strafe Left (A)"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onPointerDown={() => {
                keysRef.current['s'] = true;
              }}
              onPointerUp={() => {
                keysRef.current['s'] = false;
              }}
              onPointerLeave={() => {
                keysRef.current['s'] = false;
              }}
              className="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 active:bg-white/35 flex items-center justify-center text-white cursor-pointer"
              title="Move Backward (S / ↓)"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              onPointerDown={() => {
                keysRef.current['d'] = true;
              }}
              onPointerUp={() => {
                keysRef.current['d'] = false;
              }}
              onPointerLeave={() => {
                keysRef.current['d'] = false;
              }}
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 flex items-center justify-center text-white cursor-pointer"
              title="Strafe Right (D)"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Sprint Toggle Pill */}
          <button
            onClick={() => setSprintActive(!sprintActive)}
            className={`w-full py-1 px-2 rounded text-[10px] font-mono font-bold uppercase transition-all cursor-pointer flex items-center justify-center gap-1 ${
              sprintActive
                ? 'bg-amber-500/30 text-amber-300 border border-amber-500/60 shadow-[0_0_8px_rgba(245,158,11,0.3)]'
                : 'bg-white/5 text-white/50 hover:text-white border border-white/10'
            }`}
          >
            <Zap className="h-3 w-3" />
            <span>{sprintActive ? 'SPRINT [ON]' : 'SPRINT [OFF]'}</span>
          </button>
        </div>

        {/* Instruction overlay for first-time orientation */}
        <div className="absolute top-14 left-4 z-10 hidden md:flex items-center gap-2 rounded border border-white/10 bg-black/60 px-3 py-1.5 text-[10px] font-mono text-white/70 backdrop-blur-sm pointer-events-none">
          <Footprints className="h-3.5 w-3.5" style={{ color: activeThemeConfig.accentColor }} />
          <span>Use [WASD / Arrows / Click Ground] to walk around • Drag to look • Approach altars & press [E]</span>
        </div>
      </div>

      {/* Fast-Travel Shrine Teleport Bar */}
      <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-4 text-[#d4d4d8]">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-white">
            <Zap className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
            <span>Fast-Travel Altar Beacons</span>
          </div>
          <span className="text-[11px] font-mono text-white/50">
            Click any beacon to instantly teleport your avatar in the 3D sanctuary
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {shrines.map(s => (
            <button
              key={s.id}
              onClick={() => teleportTo(s.x, s.y, s.id)}
              className="flex items-center gap-2.5 p-2.5 rounded-lg border border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 transition-all text-left cursor-pointer group"
            >
              <span className="text-xl group-hover:scale-125 transition-transform">{s.icon}</span>
              <div className="overflow-hidden">
                <div className="font-serif text-xs font-bold text-white truncate">{s.name}</div>
                <div className="text-[10px] font-mono text-white/40">{s.element}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Controls Help Modal */}
      {controlsHelpOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setControlsHelpOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-white/15 bg-[#0a0a0a] p-6 text-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <h3 className="font-serif text-base font-bold flex items-center gap-2">
                <Footprints className="h-4 w-4 text-orange-400" />
                <span>Sanctuary Navigation Controls</span>
              </h3>
              <button
                onClick={() => setControlsHelpOpen(false)}
                className="text-white/40 hover:text-white text-xs font-mono"
              >
                ✕ CLOSE
              </button>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                <span className="text-white/60">Walk Forward / Backward</span>
                <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">W / S or ↑ / ↓</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                <span className="text-white/60">Strafe Left / Right</span>
                <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">A / D</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                <span className="text-white/60">Look Around 360°</span>
                <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">Click & Drag Mouse / Touch</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                <span className="text-white/60">Sprint / Glide Fast</span>
                <span className="text-white font-bold bg-white/10 px-2 py-0.5 rounded">Hold Shift</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5">
                <span className="text-white/60">Commune / Enter Shrine</span>
                <span className="text-orange-400 font-bold bg-orange-950/40 border border-orange-500/30 px-2 py-0.5 rounded">
                  Press [E] or Click Prompt
                </span>
              </div>
            </div>

            <button
              onClick={() => setControlsHelpOpen(false)}
              className="mt-5 w-full rounded bg-white/10 hover:bg-white/20 py-2 text-xs font-mono font-bold uppercase tracking-wider text-white"
            >
              RESUME EXPLORATION
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
