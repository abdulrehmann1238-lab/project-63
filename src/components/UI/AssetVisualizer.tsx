import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface Node {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  size: number;
  color: string;
  type: 'central' | 'asset' | 'investor';
}

interface Edge {
  from: string;
  to: string;
  animated: boolean;
}

export const AssetVisualizer: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<Node | null>(null);

  // Mouse parallax motion springs
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springConfig = { stiffness: 60, damping: 20 };
  const parallaxX = useSpring(rawX, springConfig);
  const parallaxY = useSpring(rawY, springConfig);

  const nodes: Node[] = [
    { id: 'root', label: 'OpenReal Ledger', sub: 'Anchor Registry', x: 250, y: 180, size: 28, color: '#1B365D', type: 'central' }, // Deep Navy
    { id: 'spx', label: 'SPACEX-N', sub: 'Series N Equity', x: 120, y: 100, size: 20, color: '#4A6FA5', type: 'asset' },        // Muted Blue
    { id: 'aero', label: 'AERO-IV', sub: 'Growth LP Note', x: 380, y: 100, size: 20, color: '#6F9B88', type: 'asset' },        // Soft Emerald
    { id: 'lex', label: 'LEXPM-RE', sub: 'Real Estate Note', x: 250, y: 300, size: 20, color: '#7A8B7A', type: 'asset' },      // Sage
    { id: 'musk', label: 'Elon Musk', sub: 'Accredited LP', x: 60, y: 190, size: 14, color: '#D6C6A5', type: 'investor' },     // Champagne
    { id: 'sequoia', label: 'Sequoia Cap', sub: 'Institutional', x: 440, y: 200, size: 14, color: '#D6C6A5', type: 'investor' },
    { id: 'a16z', label: 'a16z Funds', sub: 'Institutional', x: 160, y: 320, size: 14, color: '#D6C6A5', type: 'investor' },
    { id: 'tanaka', label: 'Yuki Tanaka', sub: 'International', x: 340, y: 320, size: 14, color: '#D6C6A5', type: 'investor' },
  ];

  const edges: Edge[] = [
    { from: 'root', to: 'spx', animated: true },
    { from: 'root', to: 'aero', animated: true },
    { from: 'root', to: 'lex', animated: true },
    { from: 'spx', to: 'musk', animated: false },
    { from: 'spx', to: 'a16z', animated: false },
    { from: 'aero', to: 'sequoia', animated: false },
    { from: 'aero', to: 'tanaka', animated: false },
    { from: 'lex', to: 'a16z', animated: false },
    { from: 'lex', to: 'tanaka', animated: false },
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.12;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.12;
      rawX.set(x);
      rawY.set(y);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [rawX, rawY]);

  const getNodeCoords = (id: string) => {
    const node = nodes.find(n => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[400px] border border-borderColor/40 bg-surface/30 rounded-2xl overflow-hidden select-none flex items-center justify-center"
    >
      {/* Decorative grid background */}
      <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none" />

      {/* SVG Canvas */}
      <svg 
        viewBox="0 0 500 400" 
        className="w-full h-full max-w-[500px] z-10 overflow-visible"
      >
        {/* Draw connections/edges */}
        <g>
          {edges.map((edge, idx) => {
            const start = getNodeCoords(edge.from);
            const end = getNodeCoords(edge.to);
            return (
              <line
                key={idx}
                x1={start.x}
                y1={start.y}
                x2={end.x}
                y2={end.y}
                stroke="#E7EBEF"
                strokeWidth={1.5}
                strokeDasharray={edge.animated ? '4,4' : undefined}
                className={edge.animated ? 'animate-[dash_10s_linear_infinite]' : ''}
              />
            );
          })}
        </g>

        {/* Draw interactive nodes */}
        <g>
          {nodes.map((node) => {
            const isCentral = node.type === 'central';
            const isAsset = node.type === 'asset';

            return (
              <motion.g
                key={node.id}
                style={{
                  x: isCentral ? 0 : parallaxX,
                  y: isCentral ? 0 : parallaxY,
                }}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Node outer pulse ring */}
                {isCentral && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={node.size + 8}
                    fill="transparent"
                    stroke={node.color}
                    strokeWidth={1}
                    className="opacity-20 animate-ping"
                    style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  />
                )}

                {/* Node Circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.size}
                  fill={isAsset ? '#FFFFFF' : node.color}
                  stroke={isAsset ? node.color : '#E7EBEF'}
                  strokeWidth={2}
                  className="shadow-sm transition-all duration-300"
                />

                {/* Micro Inner Core indicator for white Asset circles */}
                {isAsset && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={4}
                    fill={node.color}
                  />
                )}

                {/* Display label */}
                <text
                  x={node.x}
                  y={node.y + node.size + 14}
                  textAnchor="middle"
                  fill="#111827"
                  fontSize="9.5"
                  fontWeight="600"
                  className="font-sans"
                >
                  {node.label}
                </text>
              </motion.g>
            );
          })}
        </g>
      </svg>

      {/* Styled hovering popup detail */}
      {hoveredNode && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute bottom-4 left-4 right-4 premium-glass p-3 rounded-xl border border-borderColor shadow-lg z-20"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-secondary">
                {hoveredNode.type.toUpperCase()}
              </p>
              <h4 className="text-sm font-bold text-brand-navy">{hoveredNode.label}</h4>
              <p className="text-xs text-text-secondary mt-0.5">{hoveredNode.sub}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] bg-brand-emerald/10 text-brand-emerald px-2 py-0.5 rounded font-semibold">
                SEC COMPLIANT
              </span>
              <p className="text-[10px] text-text-secondary mt-1">Verified Ledger Hash</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Embedded CSS animation for dashed registry line sweep */}
      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -40;
          }
        }
      `}</style>
    </div>
  );
};
