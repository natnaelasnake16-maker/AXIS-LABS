
import React, { useState, useEffect, useRef } from 'react';
import { ViewState } from '../types';
import { 
  ArrowLeft, Cpu, Zap, Database, MessageSquare, Play, 
  Settings, Layers, Terminal, Share2, RefreshCw, Sparkles, Send
} from 'lucide-react';
import { chatWithCustomAgent } from '../services/gemini';

interface AiSandboxProps {
  setView: (view: ViewState) => void;
}

// --- Types for Visual Graph ---
interface Node {
  id: string;
  type: 'input' | 'agent' | 'tool' | 'database' | 'output';
  label: string;
  x: number;
  y: number;
  icon: React.ReactNode;
  color: string;
  status: 'idle' | 'active' | 'processing';
}

interface Edge {
  from: string;
  to: string;
  active: boolean;
}

const AiSandbox: React.FC<AiSandboxProps> = ({ setView }) => {
  // --- State ---
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [activeTemplate, setActiveTemplate] = useState('Simple Assistant');
  
  // Chat State
  const [input, setInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user'|'model', text: string}[]>([
    { role: 'model', text: 'Neural Engine Online. Select a template or start typing to simulate data flow.' }
  ]);
  const [isProcessing, setIsProcessing] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // --- Templates ---
  const loadTemplate = (name: string) => {
    setActiveTemplate(name);
    setChatHistory([{ role: 'model', text: `Architecture switched to: ${name}. System ready.` }]);
    
    // Reset Graph
    if (name === 'Simple Assistant') {
      setNodes([
        { id: 'n1', type: 'input', label: 'User Input', x: 100, y: 300, icon: <MessageSquare size={20}/>, color: '#ffffff', status: 'idle' },
        { id: 'n2', type: 'agent', label: 'Gemini 2.5 Flash', x: 400, y: 300, icon: <Cpu size={24}/>, color: '#00E0FF', status: 'idle' },
        { id: 'n3', type: 'output', label: 'Response', x: 700, y: 300, icon: <Terminal size={20}/>, color: '#D5FF2F', status: 'idle' },
      ]);
      setEdges([
        { from: 'n1', to: 'n2', active: false },
        { from: 'n2', to: 'n3', active: false }
      ]);
    } else if (name === 'RAG Knowledge Base') {
      setNodes([
        { id: 'n1', type: 'input', label: 'Query', x: 100, y: 300, icon: <MessageSquare size={20}/>, color: '#ffffff', status: 'idle' },
        { id: 'n2', type: 'tool', label: 'Vector DB', x: 300, y: 150, icon: <Database size={20}/>, color: '#8A2BE2', status: 'idle' },
        { id: 'n3', type: 'agent', label: 'Reasoning Engine', x: 500, y: 300, icon: <Cpu size={24}/>, color: '#00E0FF', status: 'idle' },
        { id: 'n4', type: 'output', label: 'Generated Answer', x: 800, y: 300, icon: <Terminal size={20}/>, color: '#D5FF2F', status: 'idle' },
      ]);
      setEdges([
        { from: 'n1', to: 'n3', active: false },
        { from: 'n1', to: 'n2', active: false },
        { from: 'n2', to: 'n3', active: false },
        { from: 'n3', to: 'n4', active: false }
      ]);
    } else if (name === 'Multi-Agent Swarm') {
      setNodes([
        { id: 'n1', type: 'input', label: 'Task', x: 50, y: 300, icon: <MessageSquare size={20}/>, color: '#ffffff', status: 'idle' },
        { id: 'n2', type: 'agent', label: 'Manager Agent', x: 250, y: 300, icon: <Cpu size={24}/>, color: '#00E0FF', status: 'idle' },
        { id: 'n3', type: 'tool', label: 'Researcher', x: 500, y: 150, icon: <Zap size={20}/>, color: '#FF0055', status: 'idle' },
        { id: 'n4', type: 'tool', label: 'Writer', x: 500, y: 450, icon: <Layers size={20}/>, color: '#FFAA00', status: 'idle' },
        { id: 'n5', type: 'output', label: 'Final Report', x: 750, y: 300, icon: <Terminal size={20}/>, color: '#D5FF2F', status: 'idle' },
      ]);
      setEdges([
        { from: 'n1', to: 'n2', active: false },
        { from: 'n2', to: 'n3', active: false },
        { from: 'n2', to: 'n4', active: false },
        { from: 'n3', to: 'n2', active: false },
        { from: 'n4', to: 'n2', active: false },
        { from: 'n2', to: 'n5', active: false }
      ]);
    }
  };

  useEffect(() => {
    loadTemplate('Simple Assistant');
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  // --- Logic ---
  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;
    
    const userMsg = input;
    setInput('');
    setIsProcessing(true);
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);

    // 1. Animate Input -> Agent
    animateFlow('n1');

    // Artificial delay for visual effect of "Processing"
    setTimeout(async () => {
      // 2. Activate Agent Node
      setNodes(prev => prev.map(n => n.type === 'agent' ? { ...n, status: 'processing' } : n));
      
      // 3. Call Real API
      const response = await chatWithCustomAgent(
        chatHistory.filter(m => m.role !== 'model' || !m.text.includes('System')),
        `You are simulating a ${activeTemplate} architecture. Be concise and technical.`
      );

      // 4. Animate Agent -> Output
      setNodes(prev => prev.map(n => n.type === 'agent' ? { ...n, status: 'idle' } : n));
      
      // Trigger outgoing flows depending on template
      if (activeTemplate === 'RAG Knowledge Base') {
         animateFlow('n2'); // DB
         setTimeout(() => animateFlow('n3'), 500);
      } else {
         animateFlow('n2');
      }

      setTimeout(() => {
        setChatHistory(prev => [...prev, { role: 'model', text: response }]);
        setIsProcessing(false);
      }, 800);

    }, 1000);
  };

  const animateFlow = (fromNodeId: string) => {
    // Find edges starting from this node
    setEdges(prev => prev.map(e => e.from === fromNodeId ? { ...e, active: true } : e));
    
    // Reset after animation duration
    setTimeout(() => {
      setEdges(prev => prev.map(e => e.from === fromNodeId ? { ...e, active: false } : e));
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#050A20] text-white pt-20 relative overflow-hidden font-sans flex flex-col">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,224,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,224,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />
      
      {/* Header */}
      <div className="h-16 border-b border-white/10 bg-[#050A20]/80 backdrop-blur-md px-6 flex items-center justify-between relative z-20">
        <div className="flex items-center gap-4">
          <button onClick={() => setView(ViewState.LEARN)} className="text-slate-400 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="h-6 w-px bg-white/10" />
          <h1 className="font-bold text-lg flex items-center gap-2">
            <Cpu size={20} className="text-[#00E0FF]" /> 
            AI Architecture Sandbox
          </h1>
        </div>
        
        <div className="flex gap-2">
          {['Simple Assistant', 'RAG Knowledge Base', 'Multi-Agent Swarm'].map(t => (
            <button
              key={t}
              onClick={() => loadTemplate(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                activeTemplate === t 
                  ? 'bg-[#00E0FF]/20 border-[#00E0FF] text-[#00E0FF]' 
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Main Canvas Area */}
      <div className="flex-1 relative overflow-hidden">
        
        {/* Visual Graph Container (Center) */}
        <div className="absolute inset-0 flex items-center justify-center">
           {/* SVG Layer for Connections */}
           <svg className="absolute inset-0 w-full h-full pointer-events-none">
             <defs>
               <filter id="glow">
                 <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                 <feMerge>
                   <feMergeNode in="coloredBlur"/>
                   <feMergeNode in="SourceGraphic"/>
                 </feMerge>
               </filter>
               <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                 <polygon points="0 0, 10 3.5, 0 7" fill="#334155" />
               </marker>
             </defs>
             
             {edges.map((edge, i) => {
               const start = nodes.find(n => n.id === edge.from);
               const end = nodes.find(n => n.id === edge.to);
               if (!start || !end) return null;

               // Calculate relative positions centered on screen
               // We need a simple way to map abstract x/y to screen coords.
               // For this demo, we assume the canvas is 1000x600 centered.
               const offsetX = window.innerWidth / 2 - 450;
               const offsetY = window.innerHeight / 2 - 300;
               
               const x1 = start.x + offsetX;
               const y1 = start.y + offsetY;
               const x2 = end.x + offsetX;
               const y2 = end.y + offsetY;

               return (
                 <g key={i}>
                   {/* Base Line */}
                   <path 
                     d={`M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`} 
                     stroke="#1e293b" 
                     strokeWidth="2" 
                     fill="none" 
                     markerEnd="url(#arrowhead)"
                   />
                   
                   {/* Data Packet Animation */}
                   {edge.active && (
                     <circle r="4" fill={nodes.find(n=>n.id===edge.from)?.color || '#fff'}>
                       <animateMotion 
                         dur="1s" 
                         repeatCount="1"
                         path={`M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`}
                       />
                       <animate attributeName="opacity" values="1;0" dur="1s" repeatCount="1" />
                     </circle>
                   )}
                 </g>
               );
             })}
           </svg>

           {/* Nodes Layer */}
           <div className="relative w-[900px] h-[600px]">
             {nodes.map(node => (
               <div
                 key={node.id}
                 className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 transition-all duration-500"
                 style={{ 
                   left: node.x, 
                   top: node.y,
                 }}
               >
                 <div 
                   className={`
                     w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-all duration-300 relative z-10
                     ${node.status === 'processing' ? 'scale-110 shadow-[0_0_30px_#00E0FF]' : 'scale-100'}
                   `}
                   style={{ 
                     backgroundColor: '#0A1B3F',
                     border: `2px solid ${node.status === 'processing' ? '#fff' : node.color}`,
                     boxShadow: node.status === 'processing' ? `0 0 30px ${node.color}` : `0 10px 20px rgba(0,0,0,0.5)`
                   }}
                 >
                   <div style={{ color: node.color }}>{node.icon}</div>
                   
                   {node.status === 'processing' && (
                     <div className="absolute inset-0 border-2 border-white rounded-2xl animate-ping opacity-20" />
                   )}
                 </div>
                 
                 <div className="bg-[#0A1B3F]/80 backdrop-blur px-3 py-1 rounded-full border border-white/10 text-xs font-bold text-slate-300 whitespace-nowrap">
                   {node.label}
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Floating Chat Terminal (Bottom Right) */}
        <div className="absolute bottom-6 right-6 w-[400px] h-[500px] glass-navy rounded-2xl border border-white/10 flex flex-col shadow-2xl overflow-hidden animate-in slide-in-from-right-10 duration-500 z-30">
           <div className="p-3 bg-black/40 border-b border-white/5 flex justify-between items-center">
             <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
               <Terminal size={14} /> SYSTEM CONSOLE
             </div>
             <div className="flex gap-1.5">
               <div className="w-2.5 h-2.5 rounded-full bg-red-500/20" />
               <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20" />
               <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
             </div>
           </div>
           
           <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-sm">
             {chatHistory.map((msg, i) => (
               <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                 <div className={`max-w-[85%] p-3 rounded-xl ${
                   msg.role === 'user' 
                     ? 'bg-[#00E0FF]/10 text-[#00E0FF] border border-[#00E0FF]/20' 
                     : 'bg-white/5 text-slate-300 border border-white/10'
                 }`}>
                   <span className="opacity-50 text-[10px] block mb-1 uppercase tracking-wider">{msg.role}</span>
                   {msg.text}
                 </div>
               </div>
             ))}
             {isProcessing && (
               <div className="flex justify-start">
                 <div className="bg-white/5 text-[#00E0FF] p-2 rounded-lg text-xs animate-pulse">
                   > Processing packet stream...
                 </div>
               </div>
             )}
             <div ref={chatEndRef} />
           </div>

           <div className="p-3 bg-black/40 border-t border-white/5">
             <div className="relative">
               <input
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                 placeholder="Inject data..."
                 className="w-full bg-transparent border border-white/20 rounded-lg pl-3 pr-10 py-2.5 text-sm text-white focus:border-[#00E0FF] focus:outline-none font-mono placeholder-slate-600"
                 autoFocus
               />
               <button 
                 onClick={handleSend}
                 disabled={isProcessing}
                 className="absolute right-1 top-1 p-1.5 bg-[#00E0FF] text-[#0A1B3F] rounded hover:bg-white transition-colors disabled:opacity-50"
               >
                 <Send size={14} />
               </button>
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default AiSandbox;
