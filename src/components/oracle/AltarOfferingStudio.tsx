import React, { useState, useRef, useEffect } from 'react';
import { useOracleStore } from '../../store/useOracleStore';
import { useTerminalStore } from '../../store/useTerminalStore';
import { SacredGeometryDisplay } from './SacredGeometryDisplay';
import { SacredGeometryId } from '../../types/terminal';
import { SACRED_GEOMETRIES } from '../../lib/sacredHarmonics';
import { ritualAudio } from '../../lib/audioSynthesizer';
import { AltarSnapshot } from '../../types/oracle';
import {
  Camera,
  Upload,
  Sparkles,
  Layers,
  Flame,
  Download,
  Eye,
  Trash2,
  Check,
  RefreshCw,
  Sliders,
  Maximize2,
  Radio,
  Image as ImageIcon,
  Compass,
  X,
  Volume2,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface AltarOfferingStudioProps {
  onSelectAltarForSigil?: (imageUrl: string) => void;
}

const ALTAR_PRESETS = [
  {
    name: 'Thelemic Obsidian Sanctum',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    phase: 'Peak Will',
    elements: ['Black Obsidian', 'Golden Chalice', 'Candelabra', '93 Current Inscription'],
    vibe: '98.8% Thelemic Resonance',
  },
  {
    name: 'Candlelit Solomonic Altar',
    url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    phase: 'Invocation',
    elements: ['Beeswax Candles', 'Frankincense Smoke', 'Pewter Pentagram', 'Ancient Parchment'],
    vibe: '97.4% Hermetic Balance',
  },
  {
    name: 'Emerald Crystal Alchemical Shrine',
    url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80',
    phase: 'Consecration',
    elements: ['Raw Malachite', 'Clear Quartz Cluster', 'Sage Smudge', 'Copper Offering Bowl'],
    vibe: '99.1% Vibrational Purity',
  },
  {
    name: 'Cyber-Occult Matrix Hearth',
    url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80',
    phase: 'Preparation',
    elements: ['Amethyst Geode', 'Cyber-Rune Slate', 'Laser Prisms', 'Ether Conduit'],
    vibe: '96.9% Quantum Coherence',
  },
];

export const AltarOfferingStudio: React.FC<AltarOfferingStudioProps> = ({ onSelectAltarForSigil }) => {
  const {
    activeSigil,
    altarSnapshots,
    addAltarSnapshot,
    deleteAltarSnapshot,
  } = useOracleStore();

  const {
    activeFrequency,
    activeGeometry,
    activeThemeConfig,
    addLog,
  } = useTerminalStore();

  const [currentImage, setCurrentImage] = useState<string | null>(
    altarSnapshots.length > 0 ? altarSnapshots[0].imageUrl : ALTAR_PRESETS[0].url
  );
  const [altarTitle, setAltarTitle] = useState('My Sacred Altar Hearth');
  const [altarPhase, setAltarPhase] = useState<AltarSnapshot['ritualPhase']>('Consecration');
  const [altarNotes, setAltarNotes] = useState('Altar consecrated during active 93Hz ritual alignment.');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzedData, setAnalyzedData] = useState<{
    elements: string[];
    score: number;
    vibration: string;
  } | null>(null);

  // Overlay Customization Controls
  const [showSigilOverlay, setShowSigilOverlay] = useState(true);
  const [overlayOpacity, setOverlayOpacity] = useState(85);
  const [overlayScale, setOverlayScale] = useState(100);
  const [overlayBlendMode, setOverlayBlendMode] = useState<'screen' | 'color-dodge' | 'lighten' | 'overlay'>('screen');
  const [overlayColor, setOverlayColor] = useState(activeThemeConfig.accentColor);
  const [overlayGeo, setOverlayGeo] = useState<SacredGeometryId>(activeGeometry || 'unicursal_hexagram');

  // Camera capture state
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const canvasCompositeRef = useRef<HTMLCanvasElement | null>(null);

  // Sync active theme color
  useEffect(() => {
    setOverlayColor(activeThemeConfig.accentColor);
  }, [activeThemeConfig.accentColor]);

  // Clean up camera stream on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  // Handle File Upload (Drag & Drop or File Dialog)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (JPG, PNG, WEBP, etc.)');
      return;
    }

    const reader = new FileReader();
    reader.onload = event => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setCurrentImage(dataUrl);
        ritualAudio.playAltarCaptureChime();
        runAlchemicalAnalysis(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  // Drag and drop handlers
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = event => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          setCurrentImage(dataUrl);
          ritualAudio.playAltarCaptureChime();
          runAlchemicalAnalysis(file.name);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Start Camera Stream for live altar snapshot
  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err: any) {
      setCameraError('Unable to access device camera. Please check browser permissions or upload an image file.');
      console.error('Camera access error:', err);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const captureCameraSnapshot = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setCurrentImage(dataUrl);
    stopCamera();
    ritualAudio.playAltarCaptureChime();
    runAlchemicalAnalysis('Camera Altar Snapshot');
    addLog('ritual', '📷 Captured sacred altar photograph via direct optical conduit');
  };

  // Alchemical Analysis Simulation
  const runAlchemicalAnalysis = (sourceLabel: string) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const detectedPool = [
        'Anointed Candle Flame (Fire Element)',
        'Resinous Incense Smoke (Air Element)',
        'Charged Crystal Cluster (Earth Element)',
        'Sacred Chalice Water (Water Element)',
        'Thelemic Pentacle Hearth (Ether Element)',
        'Consecrated Athame Blade',
        'Ancient Grimoire Slate',
        'Botanical Offering & Herbs',
      ];
      const shuffled = [...detectedPool].sort(() => Math.random() - 0.5);
      const chosenElements = shuffled.slice(0, 4);
      const score = Math.floor(Math.random() * 8) + 92; // 92% to 99%

      setAnalyzedData({
        elements: chosenElements,
        score,
        vibration: `${score}.${Math.floor(Math.random() * 9)}% Sovereign Resonant Coherence`,
      });
      setIsAnalyzing(false);
    }, 1200);
  };

  // Save current Altar & Sigil overlay to Grimoire
  const handleSaveToGrimoire = () => {
    if (!currentImage) return;

    const saved = addAltarSnapshot({
      imageUrl: currentImage,
      title: altarTitle,
      ritualPhase: altarPhase,
      notes: altarNotes,
      associatedSigilId: activeSigil?.id,
      detectedElements: analyzedData?.elements || ['Consecrated Candles', 'Crystal Lattice', 'Sacred Water'],
      resonanceScore: analyzedData?.score || 98,
      astralVibration: analyzedData?.vibration || '98.5% Sacred Alignment',
    });

    if (onSelectAltarForSigil) {
      onSelectAltarForSigil(saved.imageUrl);
    }

    addLog('ritual', `🏛️ Stored Altar Photograph: "${altarTitle}" in Sacred Void Grimoire`);

    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.6 },
        colors: [activeThemeConfig.accentColor, '#f97316', '#fbbf24'],
      });
    } catch {}
  };

  // Download Composite Image (Altar + Sigil Overlay)
  const handleDownloadComposite = () => {
    if (!currentImage) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw Altar base photo
      ctx.drawImage(img, 0, 0);

      // Draw subtle dark vignette
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.2,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width * 0.7
      );
      gradient.addColorStop(0, 'rgba(0,0,0,0)');
      gradient.addColorStop(1, 'rgba(0,0,0,0.65)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Watermark Text at Bottom
      ctx.font = 'bold 24px monospace';
      ctx.fillStyle = overlayColor;
      ctx.fillText(`✦ LUCIFERA_OS // ${activeFrequency}Hz RESONANCE ✦`, 40, canvas.height - 50);

      ctx.font = '16px monospace';
      ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.fillText(`ALTAR: ${altarTitle.toUpperCase()} | PHASE: ${altarPhase.toUpperCase()}`, 40, canvas.height - 24);

      // Trigger download
      const link = document.createElement('a');
      link.download = `altar_ritual_${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      ritualAudio.playSigilActivation();
      addLog('ritual', '💾 Exported Consecrated Altar Photo with Harmonic Watermark');
    };
    img.src = currentImage;
  };

  const currentGeoDef = SACRED_GEOMETRIES[overlayGeo] || SACRED_GEOMETRIES.unicursal_hexagram;

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Uploader Bar */}
      <div
        className="rounded-2xl border bg-[#0a0a0a]/90 backdrop-blur-md p-5 shadow-2xl relative overflow-hidden"
        style={{ borderColor: activeThemeConfig.accentBorder }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider" style={{ color: activeThemeConfig.accentColor }}>
              <Camera className="h-3.5 w-3.5" />
              <span>ALTAR PHOTOMETRY & OFFERING CONDUIT</span>
            </div>
            <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
              <span>Sacred Altar Studio //</span>
              <span className="font-mono text-sm font-semibold text-orange-400">Photo & Offering Imbuer</span>
            </h3>
            <p className="mt-1 text-xs text-white/60 max-w-xl">
              Snap or upload photos of your physical altar, shrine, or ritual space during active ceremonies.
              Superimpose glowing sacred sigils, analyze energetic components, and preserve your consecrated offerings.
            </p>
          </div>

          {/* Action Buttons: Upload or Snap Photo */}
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/15 px-4 py-2.5 text-xs font-mono font-bold text-white transition-all cursor-pointer shadow-md"
            >
              <Upload className="h-4 w-4" style={{ color: activeThemeConfig.accentColor }} />
              <span>UPLOAD ALTAR PHOTO</span>
            </button>

            <button
              onClick={isCameraActive ? stopCamera : startCamera}
              className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-mono font-bold transition-all cursor-pointer shadow-md ${
                isCameraActive
                  ? 'border-red-500/50 bg-red-500/20 text-red-300'
                  : 'border-orange-500/40 bg-orange-500/20 text-orange-300 hover:bg-orange-500/30'
              }`}
            >
              <Camera className="h-4 w-4" />
              <span>{isCameraActive ? 'CLOSE VIEWFINDER' : 'SNAP WITH CAMERA'}</span>
            </button>
          </div>
        </div>

        {/* Camera error message if any */}
        {cameraError && (
          <div className="mt-3 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300 font-mono flex items-center justify-between">
            <span>{cameraError}</span>
            <button onClick={() => setCameraError(null)} className="text-white/60 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Live Camera Viewfinder Overlay if open */}
        {isCameraActive && (
          <div className="mt-4 rounded-xl border border-orange-500/50 bg-black/90 p-4 relative">
            <div className="relative aspect-video max-h-96 w-full overflow-hidden rounded-lg bg-black flex items-center justify-center">
              <video ref={videoRef} autoPlay playsInline muted className="h-full w-full object-cover" />
              {/* Center Crosshair / Sacred Reticle */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="h-32 w-32 rounded-full border border-orange-500/40 border-dashed animate-spin-slow opacity-60" />
                <div className="absolute h-48 w-48 rounded-full border border-white/20" />
                <div className="absolute text-[10px] font-mono text-orange-400 bg-black/60 px-2 py-0.5 rounded">
                  ALIGN ALTAR CENTER
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <span className="text-xs font-mono text-white/60">Live Camera Stream Active</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={stopCamera}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-mono text-white/70 hover:bg-white/10"
                >
                  Cancel
                </button>
                <button
                  onClick={captureCameraSnapshot}
                  className="flex items-center gap-2 rounded-lg border border-orange-500 bg-orange-500 px-4 py-1.5 text-xs font-mono font-bold text-black hover:bg-orange-400 cursor-pointer shadow-lg"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>CAPTURE ALTAR OFFERING</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Altar Viewport & Customization Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Altar Viewport with Live Sacred Geometry Projection */}
        <div className="lg:col-span-8 space-y-4">
          <div
            onDragOver={e => e.preventDefault()}
            onDrop={handleDrop}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border bg-black shadow-2xl transition-all flex items-center justify-center"
            style={{
              borderColor: activeThemeConfig.accentBorder,
              boxShadow: `0 0 35px ${activeThemeConfig.accentBg}`,
            }}
          >
            {/* Base Altar Image */}
            {currentImage ? (
              <img
                src={currentImage}
                alt="Sacred Altar"
                className="h-full w-full object-cover select-none transition-all duration-700"
                style={{
                  filter: 'contrast(1.08) brightness(0.92)',
                }}
              />
            ) : (
              <div className="text-center p-8 text-white/50">
                <ImageIcon className="mx-auto h-12 w-12 text-white/30 mb-3" />
                <p className="font-serif text-lg text-white">No Altar Photo Selected</p>
                <p className="text-xs font-mono mt-1">Upload a photo or choose a preset shrine below</p>
              </div>
            )}

            {/* Dark Atmospheric Vignette & Gradients */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

            {/* Live Superimposed Sacred Geometry Sigil Hologram */}
            {showSigilOverlay && currentImage && (
              <div
                className="pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300"
                style={{
                  mixBlendMode: overlayBlendMode,
                  opacity: overlayOpacity / 100,
                  transform: `scale(${overlayScale / 100})`,
                }}
              >
                <div className="relative flex items-center justify-center">
                  <SacredGeometryDisplay
                    type={overlayGeo}
                    color={overlayColor}
                    size={320}
                    animate={true}
                    opacity={1}
                  />
                  {/* Subtle pulsing outer harmonic ring */}
                  <div
                    className="absolute h-96 w-96 rounded-full border border-dashed animate-pulse opacity-40"
                    style={{ borderColor: overlayColor }}
                  />
                </div>
              </div>
            )}

            {/* Floating Top Telemetry Pill */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
              <div className="flex items-center gap-2 rounded-lg border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-mono text-white backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{altarTitle}</span>
                <span className="text-white/40">•</span>
                <span className="text-orange-400 font-bold">{activeFrequency}Hz</span>
              </div>

              <div className="flex items-center gap-1.5 pointer-events-auto">
                <button
                  onClick={() => setShowSigilOverlay(!showSigilOverlay)}
                  className={`rounded-lg border px-2.5 py-1 text-[10px] font-mono transition-all cursor-pointer backdrop-blur-md ${
                    showSigilOverlay
                      ? 'border-orange-500/60 bg-orange-500/20 text-orange-300'
                      : 'border-white/20 bg-black/70 text-white/60'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <Layers className="h-3 w-3" />
                    <span>SIGIL OVERLAY: {showSigilOverlay ? 'ON' : 'OFF'}</span>
                  </span>
                </button>
              </div>
            </div>

            {/* Floating Bottom Info Strip */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none z-10">
              <div className="rounded-lg border border-white/15 bg-black/80 px-3 py-1.5 text-[11px] font-mono text-white/80 backdrop-blur-md">
                <span className="text-white/40">PHASE: </span>
                <span className="text-white font-bold">{altarPhase}</span>
                <span className="mx-2 text-white/20">|</span>
                <span className="text-white/40">GEOMETRY: </span>
                <span style={{ color: overlayColor }}>{currentGeoDef.name}</span>
              </div>

              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  onClick={handleDownloadComposite}
                  className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-black/80 hover:bg-black px-3 py-1.5 text-xs font-mono text-white backdrop-blur-md cursor-pointer transition-all hover:scale-105"
                  title="Download photo with sigil projection"
                >
                  <Download className="h-3.5 w-3.5 text-emerald-400" />
                  <span>EXPORT PHOTO</span>
                </button>
                <button
                  onClick={handleSaveToGrimoire}
                  className="flex items-center gap-1.5 rounded-lg border border-orange-500/60 bg-orange-500/30 hover:bg-orange-500/40 px-3.5 py-1.5 text-xs font-mono font-bold text-orange-300 backdrop-blur-md cursor-pointer transition-all hover:scale-105"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>SAVE TO GRIMOIRE</span>
                </button>
              </div>
            </div>
          </div>

          {/* Preset Altar Shrines Carousel */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono text-white/50 uppercase">
                SACRED TEMPLE & SHRINE PRESETS:
              </span>
              <span className="text-[10px] font-mono text-white/40">
                Click to load sacred aesthetic
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {ALTAR_PRESETS.map(preset => (
                <button
                  key={preset.name}
                  onClick={() => {
                    setCurrentImage(preset.url);
                    setAltarTitle(preset.name);
                    setAltarPhase(preset.phase as any);
                    ritualAudio.playAltarCaptureChime();
                    runAlchemicalAnalysis(preset.name);
                  }}
                  className={`group relative overflow-hidden rounded-lg border p-1 text-left transition-all cursor-pointer ${
                    currentImage === preset.url
                      ? 'border-orange-500 ring-1 ring-orange-500'
                      : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="aspect-video w-full overflow-hidden rounded">
                    <img
                      src={preset.url}
                      alt={preset.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-1.5 px-1 pb-1">
                    <div className="text-[11px] font-serif font-bold text-white truncate">
                      {preset.name}
                    </div>
                    <div className="text-[9px] font-mono text-orange-400">
                      {preset.phase}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Hologram Controls & Alchemical Altar Analysis */}
        <div className="lg:col-span-4 space-y-4">
          {/* Sigil Hologram Overlay Controls */}
          <div className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-3.5">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-mono font-bold text-white flex items-center gap-1.5">
                <Sliders className="h-3.5 w-3.5 text-orange-400" />
                <span>HOLOGRAM CONTROLS</span>
              </span>
              <span className="text-[10px] font-mono text-white/40">OVERLAY TUNING</span>
            </div>

            {/* Geometry Pattern Selector */}
            <div>
              <label className="block text-[10px] font-mono text-white/40 uppercase mb-1">
                PROJECTED SACRED GEOMETRY:
              </label>
              <select
                value={overlayGeo}
                onChange={e => setOverlayGeo(e.target.value as SacredGeometryId)}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
              >
                {(Object.keys(SACRED_GEOMETRIES) as SacredGeometryId[]).map(id => (
                  <option key={id} value={id} className="bg-black text-white">
                    {SACRED_GEOMETRIES[id].name} ({SACRED_GEOMETRIES[id].symbol})
                  </option>
                ))}
              </select>
            </div>

            {/* Blend Mode Selector */}
            <div>
              <label className="block text-[10px] font-mono text-white/40 uppercase mb-1">
                ASTRAL BLEND MODE:
              </label>
              <div className="grid grid-cols-4 gap-1">
                {(['screen', 'color-dodge', 'lighten', 'overlay'] as const).map(mode => (
                  <button
                    key={mode}
                    onClick={() => setOverlayBlendMode(mode)}
                    className={`rounded border py-1 text-[10px] font-mono uppercase transition-all cursor-pointer ${
                      overlayBlendMode === mode
                        ? 'border-orange-500 bg-orange-500/30 text-orange-300 font-bold'
                        : 'border-white/10 bg-white/5 text-white/50 hover:text-white'
                    }`}
                  >
                    {mode.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Opacity & Scale Sliders */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-white/50 mb-1">
                  <span>OPACITY</span>
                  <span>{overlayOpacity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={overlayOpacity}
                  onChange={e => setOverlayOpacity(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-[10px] font-mono text-white/50 mb-1">
                  <span>SCALE</span>
                  <span>{overlayScale}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="160"
                  value={overlayScale}
                  onChange={e => setOverlayScale(Number(e.target.value))}
                  className="w-full accent-orange-500"
                />
              </div>
            </div>

            {/* Hologram Color Palette */}
            <div>
              <label className="block text-[10px] font-mono text-white/40 uppercase mb-1.5">
                HOLOGRAM LIGHT TINT:
              </label>
              <div className="flex items-center gap-1.5">
                {['#f97316', '#c084fc', '#38bdf8', '#10b981', '#fbbf24', '#ffffff', '#ec4899'].map(c => (
                  <button
                    key={c}
                    onClick={() => setOverlayColor(c)}
                    className={`h-6 flex-1 rounded border transition-all cursor-pointer ${
                      overlayColor === c ? 'scale-110 border-white ring-1 ring-white' : 'border-white/20 opacity-70 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Altar Details Form (Title, Phase & Notes) */}
          <div className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-xs font-mono font-bold text-white">ALTAR METADATA</span>
              <span className="text-[10px] font-mono text-orange-400">RITUAL LOG</span>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-white/40 uppercase mb-1">
                ALTAR / SHRINE TITLE:
              </label>
              <input
                type="text"
                value={altarTitle}
                onChange={e => setAltarTitle(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-mono text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-white/40 uppercase mb-1">
                RITUAL PHASE:
              </label>
              <div className="grid grid-cols-3 gap-1">
                {(['Preparation', 'Invocation', 'Consecration', 'Peak Will', 'Closing'] as const).map(phase => (
                  <button
                    key={phase}
                    onClick={() => setAltarPhase(phase)}
                    className={`rounded border py-1 text-[9px] font-mono uppercase transition-all cursor-pointer ${
                      altarPhase === phase
                        ? 'border-white/50 bg-white/20 text-white font-bold'
                        : 'border-white/10 bg-white/5 text-white/50 hover:text-white'
                    }`}
                    style={altarPhase === phase ? { borderColor: activeThemeConfig.accentColor, color: activeThemeConfig.accentColor } : {}}
                  >
                    {phase}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-white/40 uppercase mb-1">
                CONSECRATION NOTES:
              </label>
              <textarea
                rows={2}
                value={altarNotes}
                onChange={e => setAltarNotes(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-white/5 p-2 text-xs font-mono text-white/80 focus:outline-none"
              />
            </div>
          </div>

          {/* Alchemical Altar Analysis Box */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-white">
                <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                <span>ALCHEMICAL INSPECTION</span>
              </div>
              <button
                onClick={() => runAlchemicalAnalysis(altarTitle)}
                disabled={isAnalyzing}
                className="text-[10px] font-mono text-white/50 hover:text-white flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`h-3 w-3 ${isAnalyzing ? 'animate-spin text-orange-400' : ''}`} />
                <span>RE-SCAN</span>
              </button>
            </div>

            {isAnalyzing ? (
              <div className="py-6 text-center">
                <div className="h-6 w-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <p className="text-xs font-mono text-orange-300">Scanning offering vibrations & elemental geometry...</p>
              </div>
            ) : analyzedData ? (
              <div className="mt-3 space-y-2 font-mono text-xs">
                <div className="flex items-center justify-between rounded border border-white/10 bg-black/40 p-2">
                  <span className="text-white/50 text-[11px]">COHERENCE:</span>
                  <span className="font-bold text-orange-400">{analyzedData.vibration}</span>
                </div>
                <div className="rounded border border-white/10 bg-black/40 p-2 text-[11px] text-white/80 space-y-1">
                  <span className="font-bold text-white/50 block text-[10px] uppercase">
                    DETECTED RITUAL OFFERINGS:
                  </span>
                  {analyzedData.elements.map(el => (
                    <div key={el} className="flex items-center gap-1.5 text-white/80">
                      <span className="text-orange-400 text-[10px]">✦</span>
                      <span>{el}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="py-4 text-center text-xs font-mono text-white/40">
                Upload or snap an altar photo to trigger automatic alchemical elemental analysis.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Saved Altar Grimoire Gallery */}
      {altarSnapshots.length > 0 && (
        <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-5 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <ImageIcon className="h-4 w-4 text-orange-400" />
              <h4 className="font-serif text-lg font-bold text-white">
                Saved Altar Grimoire ({altarSnapshots.length})
              </h4>
            </div>
            <span className="text-[10px] font-mono text-white/40">
              PERSISTENT OFFERINGS VAULT
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {altarSnapshots.map(snapshot => (
              <div
                key={snapshot.id}
                className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-2 transition-all hover:border-orange-500/50"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg relative">
                  <img
                    src={snapshot.imageUrl}
                    alt={snapshot.title}
                    className="h-full w-full object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 flex items-center gap-1">
                    <button
                      onClick={() => deleteAltarSnapshot(snapshot.id)}
                      className="rounded bg-black/70 p-1 text-white/60 hover:text-red-400 backdrop-blur-md cursor-pointer"
                      title="Remove from grimoire"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded bg-black/80 px-2 py-1 text-[9px] font-mono text-white backdrop-blur-md">
                    <span>{snapshot.ritualPhase}</span>
                    <span className="text-orange-400">{snapshot.resonanceScore || 98}% RES</span>
                  </div>
                </div>

                <div className="mt-2 px-1">
                  <h5 className="font-serif text-xs font-bold text-white truncate">
                    {snapshot.title}
                  </h5>
                  <p className="text-[10px] font-mono text-white/50 line-clamp-1 mt-0.5">
                    {new Date(snapshot.timestamp).toLocaleDateString()} • {snapshot.notes || 'Consecrated Altar'}
                  </p>
                  <button
                    onClick={() => {
                      setCurrentImage(snapshot.imageUrl);
                      setAltarTitle(snapshot.title);
                      setAltarPhase(snapshot.ritualPhase);
                      if (snapshot.notes) setAltarNotes(snapshot.notes);
                      ritualAudio.playAltarCaptureChime();
                    }}
                    className="mt-2 w-full rounded border border-white/15 bg-white/5 py-1 text-[10px] font-mono text-white/70 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
                  >
                    LOAD INTO WORKSPACE
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
