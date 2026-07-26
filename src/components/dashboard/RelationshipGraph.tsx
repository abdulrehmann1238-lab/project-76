import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { GraphNode } from '../../types';
import { Network, Layers, Sparkles, Filter, Maximize2, RefreshCw } from 'lucide-react';

export const RelationshipGraph: React.FC = () => {
  const { graphNodes } = useAppState();
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(graphNodes[0]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Heuristics', 'Strategy', 'Values', 'Architecture', 'Philosophies', 'Security'];

  const filteredNodes = activeCategory === 'All'
    ? graphNodes
    : graphNodes.filter((n) => n.category === activeCategory);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#ECE8DD]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">COGNITIVE TOPOGRAPHY</span>
          <h1 className="font-editorial text-4xl italic text-[#1C1A17]">Memory Relationship Graph</h1>
          <p className="text-xs text-[#686052]">Interactive 2D topological mapping of decision frameworks and core concepts.</p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="bg-[#F4F2EB] p-1 rounded-full border border-[#E1DCD0] flex space-x-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all ${
                  activeCategory === cat
                    ? 'bg-[#1C1A17] text-[#FAF9F5]'
                    : 'text-[#686052] hover:text-[#1C1A17]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Canvas + Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Interactive Graph Canvas Window */}
        <div className="lg:col-span-8 bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 relative min-h-[480px] shadow-floating flex flex-col justify-between overflow-hidden">
          
          {/* Subtle Canvas Grid Background */}
          <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none" />

          {/* Top Controls */}
          <div className="flex justify-between items-center z-10">
            <div className="flex items-center space-x-2 font-mono text-xs text-[#A39C8C]">
              <Network className="w-4 h-4 text-[#1C1A17]" />
              <span>INTERACTIVE TOPOLOGY CANVAS</span>
            </div>
            <button className="p-2 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] text-[#686052] hover:text-[#1C1A17]">
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>

          {/* SVG Node Connections Map */}
          <div className="relative w-full h-[360px] my-auto">
            <svg className="w-full h-full">
              {/* Lines linking nodes */}
              {filteredNodes.map((source) =>
                source.connections.map((targetId) => {
                  const target = graphNodes.find((n) => n.id === targetId);
                  if (!target) return null;
                  const isHighlighted =
                    selectedNode && (selectedNode.id === source.id || selectedNode.id === target.id);
                  return (
                    <line
                      key={`${source.id}-${targetId}`}
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={isHighlighted ? '#1C1A17' : '#D5CFC0'}
                      strokeWidth={isHighlighted ? 2 : 1}
                      strokeDasharray={isHighlighted ? 'none' : '4 4'}
                      className="transition-all duration-300"
                    />
                  );
                })
              )}

              {/* Render Nodes */}
              {filteredNodes.map((node) => {
                const isSelected = selectedNode?.id === node.id;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedNode(node)}
                    className="cursor-pointer group"
                  >
                    {/* Outer Glow Halo */}
                    <circle
                      r={isSelected ? 26 : 18}
                      fill={isSelected ? '#F4F2EB' : '#FAF9F5'}
                      stroke={isSelected ? '#1C1A17' : '#C8C1B2'}
                      strokeWidth={isSelected ? 2 : 1}
                      className="transition-all duration-300"
                    />
                    
                    {/* Center Core Circle */}
                    <circle
                      r={6}
                      fill={isSelected ? '#1C1A17' : '#8C8270'}
                    />

                    {/* Node Label Text */}
                    <text
                      y={34}
                      textAnchor="middle"
                      className={`text-[11px] font-mono transition-all ${
                        isSelected ? 'fill-[#1C1A17] font-bold' : 'fill-[#686052]'
                      }`}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Canvas Bottom Legend */}
          <div className="flex justify-between items-center z-10 text-[10px] font-mono text-[#A39C8C] pt-2 border-t border-[#ECE8DD]">
            <span>NODES: {filteredNodes.length}</span>
            <span>CLICK NODE TO INSPECT RELATIONAL WEIGHTS</span>
          </div>
        </div>

        {/* Right Inspector Panel */}
        <div className="lg:col-span-4 bg-[#F4F2EB] border border-[#E1DCD0] rounded-3xl p-6 space-y-6 shadow-subtle flex flex-col justify-between">
          {selectedNode ? (
            <div className="space-y-6">
              <div>
                <span className="font-mono text-[10px] uppercase bg-[#FAF9F5] text-[#686052] px-2.5 py-1 rounded border border-[#E1DCD0]">
                  {selectedNode.category}
                </span>
                <h3 className="font-editorial text-3xl italic text-[#1C1A17] mt-3">{selectedNode.label}</h3>
                <p className="text-xs text-[#686052] font-light mt-1">
                  Core node in Alexander Vance's cognitive twin graph.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E1DCD0]">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#686052]">IMPORTANCE SCORE</span>
                  <span className="text-[#1C1A17] font-bold">{selectedNode.importance}/100</span>
                </div>

                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#686052]">LINKED CONNECTIONS</span>
                  <span className="text-[#1C1A17] font-bold">{selectedNode.connections.length} Nodes</span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <p className="text-[10px] font-mono uppercase text-[#A39C8C]">DIRECTLY CONNECTED MEMORIES</p>
                {selectedNode.connections.map((cId) => {
                  const conn = graphNodes.find((n) => n.id === cId);
                  return (
                    <div
                      key={cId}
                      onClick={() => setSelectedNode(conn || null)}
                      className="p-3 rounded-xl bg-[#FAF9F5] border border-[#E1DCD0] hover:border-[#1C1A17] cursor-pointer transition-colors text-xs flex justify-between items-center"
                    >
                      <span className="font-medium text-[#1C1A17]">{conn?.label}</span>
                      <span className="font-mono text-[10px] text-[#A39C8C]">{conn?.category}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center my-auto text-xs text-[#A39C8C]">
              Select a node on the canvas to inspect relationship vectors.
            </div>
          )}

          <div className="pt-4 border-t border-[#E1DCD0]">
            <button className="w-full py-2.5 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all">
              Re-Cluster Topological Weights
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
