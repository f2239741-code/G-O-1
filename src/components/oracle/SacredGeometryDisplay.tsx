import React from 'react';
import { SacredGeometryId } from '../../types/terminal';

interface SacredGeometryDisplayProps {
  type: SacredGeometryId;
  color?: string;
  className?: string;
  size?: number;
  animate?: boolean;
  opacity?: number;
  showFormulaBadge?: boolean;
}

export const SacredGeometryDisplay: React.FC<SacredGeometryDisplayProps> = ({
  type,
  color = '#f97316',
  className = 'h-64 w-64',
  size = 200,
  animate = true,
  opacity = 0.85,
}) => {
  const spinClass = animate ? 'animate-spin-slow' : '';

  switch (type) {
    case 'flower_of_life':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          {/* Outer Boundary Concentric Rings */}
          <circle cx="0" cy="0" r="95" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity={opacity * 0.5} />
          <circle cx="0" cy="0" r="102" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="4 3" strokeOpacity={opacity * 0.4} />
          <circle cx="0" cy="0" r="30" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity} />

          {/* Inner 6 Petals */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 30;
            const y = Math.sin(rad) * 30;
            return (
              <circle
                key={`inner_${i}`}
                cx={x}
                cy={y}
                r="30"
                fill="none"
                stroke={color}
                strokeWidth="1"
                strokeOpacity={opacity * 0.8}
              />
            );
          })}

          {/* Outer Ring of 12 Circles */}
          {[30, 90, 150, 210, 270, 330].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 52;
            const y = Math.sin(rad) * 52;
            return (
              <circle
                key={`mid_${i}`}
                cx={x}
                cy={y}
                r="30"
                fill="none"
                stroke={color}
                strokeWidth="0.8"
                strokeOpacity={opacity * 0.6}
              />
            );
          })}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 60;
            const y = Math.sin(rad) * 60;
            return (
              <circle
                key={`outer_${i}`}
                cx={x}
                cy={y}
                r="30"
                fill="none"
                stroke={color}
                strokeWidth="0.8"
                strokeOpacity={opacity * 0.5}
              />
            );
          })}

          {/* Hexagonal Lattice */}
          <polygon
            points="0,-95 82.2,-47.5 82.2,47.5 0,95 -82.2,47.5 -82.2,-47.5"
            fill="none"
            stroke={color}
            strokeWidth="0.8"
            strokeDasharray="2 4"
            strokeOpacity={opacity * 0.4}
          />
        </svg>
      );

    case 'metatron':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          {/* Outer Boundary */}
          <circle cx="0" cy="0" r="95" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.4} />

          {/* Center Sphere */}
          <circle cx="0" cy="0" r="14" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity={opacity} />

          {/* 6 Inner Nodes */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 42;
            const y = Math.sin(rad) * 42;
            return (
              <g key={`node_${i}`}>
                <circle cx={x} cy={y} r="14" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.85} />
                <line x1="0" y1="0" x2={x} y2={y} stroke={color} strokeWidth="0.9" strokeOpacity={opacity * 0.5} />
              </g>
            );
          })}

          {/* 6 Outer Nodes */}
          {[30, 90, 150, 210, 270, 330].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 78;
            const y = Math.sin(rad) * 78;
            return (
              <circle
                key={`outer_node_${i}`}
                cx={x}
                cy={y}
                r="14"
                fill="none"
                stroke={color}
                strokeWidth="1.2"
                strokeOpacity={opacity * 0.85}
              />
            );
          })}

          {/* Metatron's Interconnected Vector Lines */}
          <polygon
            points="0,-78 67.5,39 -67.5,39"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
            strokeOpacity={opacity * 0.6}
          />
          <polygon
            points="0,78 67.5,-39 -67.5,-39"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
            strokeOpacity={opacity * 0.6}
          />
          <polygon
            points="78,0 -39,67.5 -39,-67.5"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
            strokeOpacity={opacity * 0.6}
          />
          <polygon
            points="-78,0 39,67.5 39,-67.5"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
            strokeOpacity={opacity * 0.6}
          />
        </svg>
      );

    case 'sri_yantra':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          {/* Outer Square Gateway Bhupura */}
          <rect x="-96" y="-96" width="192" height="192" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.4} />
          <circle cx="0" cy="0" r="90" fill="none" stroke={color} strokeWidth="1" strokeOpacity={opacity * 0.4} />
          <circle cx="0" cy="0" r="76" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="3 3" strokeOpacity={opacity * 0.3} />

          {/* 16 Lotus Petals */}
          {[...Array(16)].map((_, i) => {
            const rad = (i * Math.PI) / 8;
            const x = Math.cos(rad) * 78;
            const y = Math.sin(rad) * 78;
            return <circle key={`lotus_${i}`} cx={x} cy={y} r="6" fill="none" stroke={color} strokeWidth="0.6" strokeOpacity={opacity * 0.4} />;
          })}

          {/* 4 Shiva Upward Triangles */}
          <polygon points="0,-72 62,36 -62,36" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.9} />
          <polygon points="0,-54 48,27 -48,27" fill="none" stroke={color} strokeWidth="1.1" strokeOpacity={opacity * 0.8} />
          <polygon points="0,-36 32,18 -32,18" fill="none" stroke={color} strokeWidth="1.0" strokeOpacity={opacity * 0.75} />
          <polygon points="0,-20 18,10 -18,10" fill="none" stroke={color} strokeWidth="0.9" strokeOpacity={opacity * 0.7} />

          {/* 5 Shakti Downward Triangles */}
          <polygon points="0,72 62,-36 -62,-36" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.9} />
          <polygon points="0,58 50,-29 -50,-29" fill="none" stroke={color} strokeWidth="1.1" strokeOpacity={opacity * 0.85} />
          <polygon points="0,44 38,-22 -38,-22" fill="none" stroke={color} strokeWidth="1.0" strokeOpacity={opacity * 0.8} />
          <polygon points="0,30 26,-15 -26,-15" fill="none" stroke={color} strokeWidth="0.9" strokeOpacity={opacity * 0.75} />
          <polygon points="0,16 14,-8 -14,-8" fill="none" stroke={color} strokeWidth="0.8" strokeOpacity={opacity * 0.7} />

          {/* Central Bindu Point */}
          <circle cx="0" cy="0" r="3" fill={color} fillOpacity={opacity} />
        </svg>
      );

    case 'merkaba':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          <circle cx="0" cy="0" r="95" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="3 3" strokeOpacity={opacity * 0.3} />

          {/* Upward Light Tetrahedron */}
          <polygon points="0,-85 73.6,42.5 -73.6,42.5" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity={opacity} />
          <line x1="0" y1="-85" x2="0" y2="42.5" stroke={color} strokeWidth="1" strokeOpacity={opacity * 0.6} />
          <line x1="73.6" y1="42.5" x2="-36.8" y2="-21.2" stroke={color} strokeWidth="0.8" strokeOpacity={opacity * 0.5} />
          <line x1="-73.6" y1="42.5" x2="36.8" y2="-21.2" stroke={color} strokeWidth="0.8" strokeOpacity={opacity * 0.5} />

          {/* Downward Grounding Tetrahedron */}
          <polygon points="0,85 73.6,-42.5 -73.6,-42.5" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity={opacity} />
          <line x1="0" y1="85" x2="0" y2="-42.5" stroke={color} strokeWidth="1" strokeOpacity={opacity * 0.6} />
          <line x1="73.6" y1="-42.5" x2="-36.8" y2="21.2" stroke={color} strokeWidth="0.8" strokeOpacity={opacity * 0.5} />
          <line x1="-73.6" y1="-42.5" x2="36.8" y2="21.2" stroke={color} strokeWidth="0.8" strokeOpacity={opacity * 0.5} />

          {/* Core Central Diamond */}
          <polygon points="0,-25 25,0 0,25 -25,0" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.8} />
          <circle cx="0" cy="0" r="6" fill={color} fillOpacity={opacity * 0.4} stroke={color} strokeWidth="1" />
        </svg>
      );

    case 'torus':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          {/* Overlapping Toroidal Elliptical Rings */}
          {[0, 30, 60, 90, 120, 150].map((deg, i) => (
            <ellipse
              key={`torus_ring_${i}`}
              cx="0"
              cy="0"
              rx="90"
              ry="32"
              transform={`rotate(${deg})`}
              fill="none"
              stroke={color}
              strokeWidth="1.1"
              strokeOpacity={opacity * 0.7}
            />
          ))}
          {/* Inner Vortex Core Rings */}
          {[15, 45, 75, 105, 135, 165].map((deg, i) => (
            <ellipse
              key={`torus_inner_${i}`}
              cx="0"
              cy="0"
              rx="55"
              ry="20"
              transform={`rotate(${deg})`}
              fill="none"
              stroke={color}
              strokeWidth="0.8"
              strokeOpacity={opacity * 0.5}
            />
          ))}
          <circle cx="0" cy="0" r="14" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity={opacity} />
          <circle cx="0" cy="0" r="92" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="3 3" strokeOpacity={opacity * 0.3} />
        </svg>
      );

    case 'seed_of_life':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          {/* Outer Boundary */}
          <circle cx="0" cy="0" r="90" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.5} />
          <circle cx="0" cy="0" r="96" fill="none" stroke={color} strokeWidth="0.7" strokeDasharray="4 4" strokeOpacity={opacity * 0.3} />

          {/* Central Genesis Circle */}
          <circle cx="0" cy="0" r="45" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity={opacity} />

          {/* 6 Outer Genesis Spheres (Vesica Piscis intersections) */}
          {[0, 60, 120, 180, 240, 300].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 45;
            const y = Math.sin(rad) * 45;
            return (
              <circle
                key={`seed_${i}`}
                cx={x}
                cy={y}
                r="45"
                fill="none"
                stroke={color}
                strokeWidth="1.3"
                strokeOpacity={opacity * 0.85}
              />
            );
          })}

          {/* Hexagonal Cross Connectors */}
          <polygon
            points="0,-45 39,-22.5 39,22.5 0,45 -39,22.5 -39,-22.5"
            fill="none"
            stroke={color}
            strokeWidth="0.8"
            strokeDasharray="2 3"
            strokeOpacity={opacity * 0.4}
          />
        </svg>
      );

    case 'unicursal_hexagram':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          {/* Boundary Circles */}
          <circle cx="0" cy="0" r="95" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.4} />
          <circle cx="0" cy="0" r="102" fill="none" stroke={color} strokeWidth="0.8" strokeDasharray="3 3" strokeOpacity={opacity * 0.3} />

          {/* Unbroken Thelemic Unicursal Hexagram Path */}
          <path
            d="M 0,-85 L 55,50 L -75,-25 L 75,-25 L -55,50 Z"
            fill="none"
            stroke={color}
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeOpacity={opacity}
          />

          {/* Central 5-Petal Botanical / Solar Cross */}
          {[0, 72, 144, 216, 288].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 16;
            const y = Math.sin(rad) * 16;
            return (
              <circle
                key={`petal_${i}`}
                cx={x}
                cy={y}
                r="8"
                fill="none"
                stroke={color}
                strokeWidth="0.9"
                strokeOpacity={opacity * 0.7}
              />
            );
          })}
          <circle cx="0" cy="0" r="4" fill={color} fillOpacity={opacity} />

          {/* 93 Current Glyph markers */}
          <text
            x="0"
            y="-90"
            fill={color}
            fontSize="9"
            fontFamily="monospace"
            textAnchor="middle"
            fillOpacity={opacity * 0.7}
          >
            93
          </text>
        </svg>
      );

    case 'golden_spiral':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          <circle cx="0" cy="0" r="95" fill="none" stroke={color} strokeWidth="0.8" strokeOpacity={opacity * 0.3} />

          {/* Fibonacci Golden Spiral curve */}
          <path
            d="M 0,0 
               A 4,4 0 0,1 4,-4 
               A 8,8 0 0,1 12,4 
               A 14,14 0 0,1 -2,18 
               A 24,24 0 0,1 -26,-6 
               A 40,40 0 0,1 14,-46 
               A 66,66 0 0,1 80,20 
               A 108,108 0 0,1 -28,128"
            fill="none"
            stroke={color}
            strokeWidth="2.0"
            strokeLinecap="round"
            strokeOpacity={opacity}
          />

          {/* Golden Section Concentric Rings & Rays */}
          {[12, 24, 40, 66, 92].map((r, i) => (
            <circle
              key={`phi_ring_${i}`}
              cx="0"
              cy="0"
              r={r}
              fill="none"
              stroke={color}
              strokeWidth="0.7"
              strokeDasharray="2 3"
              strokeOpacity={opacity * 0.4}
            />
          ))}

          {/* Phi Glyph */}
          <text
            x="0"
            y="5"
            fill={color}
            fontSize="14"
            fontFamily="serif"
            textAnchor="middle"
            fillOpacity={opacity}
          >
            Φ
          </text>
        </svg>
      );

    case 'tesseract':
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          <circle cx="0" cy="0" r="95" fill="none" stroke={color} strokeWidth="0.7" strokeDasharray="3 3" strokeOpacity={opacity * 0.25} />

          {/* Outer Cube Projection (Isometric Hexagon) */}
          <polygon
            points="0,-85 73.6,-42.5 73.6,42.5 0,85 -73.6,42.5 -73.6,-42.5"
            fill="none"
            stroke={color}
            strokeWidth="1.6"
            strokeOpacity={opacity}
          />

          {/* Inner 4D Projected Cube */}
          <polygon
            points="0,-42 36.8,-21.2 36.8,21.2 0,42 -36.8,21.2 -36.8,-21.2"
            fill="none"
            stroke={color}
            strokeWidth="1.4"
            strokeOpacity={opacity * 0.9}
          />

          {/* Inter-dimensional Vertex Struts */}
          <line x1="0" y1="-85" x2="0" y2="-42" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.8} />
          <line x1="73.6" y1="-42.5" x2="36.8" y2="-21.2" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.8} />
          <line x1="73.6" y1="42.5" x2="36.8" y2="21.2" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.8} />
          <line x1="0" y1="85" x2="0" y2="42" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.8} />
          <line x1="-73.6" y1="42.5" x2="-36.8" y2="21.2" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.8} />
          <line x1="-73.6" y1="-42.5" x2="-36.8" y2="-21.2" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.8} />

          {/* Diagonal Crossing Quantum Ties */}
          <line x1="0" y1="0" x2="0" y2="-42" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity={opacity * 0.4} />
          <line x1="0" y1="0" x2="36.8" y2="21.2" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity={opacity * 0.4} />
          <line x1="0" y1="0" x2="-36.8" y2="21.2" stroke={color} strokeWidth="0.8" strokeDasharray="2 2" strokeOpacity={opacity * 0.4} />
          <circle cx="0" cy="0" r="3" fill={color} fillOpacity={opacity} />
        </svg>
      );

    case 'vector_equilibrium':
    default:
      return (
        <svg
          viewBox="-110 -110 220 220"
          className={`${className} ${spinClass}`}
          style={{ width: size, height: size }}
        >
          <circle cx="0" cy="0" r="85" fill="none" stroke={color} strokeWidth="1.0" strokeOpacity={opacity * 0.5} />
          <circle cx="0" cy="0" r="95" fill="none" stroke={color} strokeWidth="0.7" strokeDasharray="4 3" strokeOpacity={opacity * 0.3} />

          {/* 12 Outer Boundary Vertices (Cuboctahedron / Vector Equilibrium) */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            const x = Math.cos(rad) * 75;
            const y = Math.sin(rad) * 75;
            return (
              <g key={`ve_node_${i}`}>
                {/* 12 Equal Radial Vectors meeting at Center (R=1.0) */}
                <line x1="0" y1="0" x2={x} y2={y} stroke={color} strokeWidth="1" strokeOpacity={opacity * 0.65} />
                <circle cx={x} cy={y} r="5" fill="none" stroke={color} strokeWidth="1.2" strokeOpacity={opacity * 0.85} />
              </g>
            );
          })}

          {/* Square and Triangle Faces */}
          <polygon
            points="0,-75 65,-37.5 65,37.5 0,75 -65,37.5 -65,-37.5"
            fill="none"
            stroke={color}
            strokeWidth="1.3"
            strokeOpacity={opacity * 0.8}
          />
          <polygon
            points="-37.5,-65 37.5,-65 75,0 37.5,65 -37.5,65 -75,0"
            fill="none"
            stroke={color}
            strokeWidth="1.3"
            strokeOpacity={opacity * 0.8}
          />

          {/* Zero-Phase Center Singularity */}
          <circle cx="0" cy="0" r="10" fill="none" stroke={color} strokeWidth="1.5" strokeOpacity={opacity} />
          <circle cx="0" cy="0" r="4" fill={color} fillOpacity={opacity} />
        </svg>
      );
  }
};
