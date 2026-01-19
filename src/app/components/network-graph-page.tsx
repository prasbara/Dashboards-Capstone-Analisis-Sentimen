import { useState, useCallback, useRef } from 'react';
import { motion } from 'motion/react';
import ForceGraph2D from 'react-force-graph-2d';
import { Upload, Home, ZoomIn, ZoomOut, Maximize2, Download, Info } from 'lucide-react';
import { toast } from 'sonner';

interface NetworkNode {
  id: string;
  label: string;
  group: number;
  size: number;
  sentiment: string;
  color: string;
  val: number;
}

interface NetworkEdge {
  source: string;
  target: string;
  value: number;
}

interface NetworkData {
  nodes: NetworkNode[];
  links: NetworkEdge[];
}

interface NetworkGraphPageProps {
  onBackToDashboard: () => void;
}

export function NetworkGraphPage({ onBackToDashboard }: NetworkGraphPageProps) {
  const [graphData, setGraphData] = useState<NetworkData | null>(null);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const graphRef = useRef<any>();

  // Example data untuk demo
  const loadExampleData = () => {
    const exampleData: NetworkData = {
      nodes: [
        { id: '1', label: 'user_pemkot1', group: 1, size: 20, sentiment: 'positive', color: '#10B981', val: 20 },
        { id: '2', label: 'warga_smg', group: 1, size: 15, sentiment: 'positive', color: '#10B981', val: 15 },
        { id: '3', label: 'semarang_info', group: 2, size: 18, sentiment: 'neutral', color: '#6B7280', val: 18 },
        { id: '4', label: 'kritik_konstruktif', group: 3, size: 12, sentiment: 'negative', color: '#EF4444', val: 12 },
        { id: '5', label: 'fans_pemkot', group: 1, size: 22, sentiment: 'positive', color: '#10B981', val: 22 },
        { id: '6', label: 'neutral_citizen', group: 2, size: 14, sentiment: 'neutral', color: '#6B7280', val: 14 },
        { id: '7', label: 'complaint_dept', group: 3, size: 16, sentiment: 'negative', color: '#EF4444', val: 16 },
        { id: '8', label: 'support_team', group: 1, size: 19, sentiment: 'positive', color: '#10B981', val: 19 },
      ],
      links: [
        { source: '1', target: '2', value: 5 },
        { source: '1', target: '5', value: 8 },
        { source: '2', target: '5', value: 6 },
        { source: '3', target: '6', value: 4 },
        { source: '4', target: '7', value: 7 },
        { source: '1', target: '8', value: 9 },
        { source: '5', target: '8', value: 7 },
        { source: '3', target: '4', value: 3 },
        { source: '6', target: '7', value: 2 },
      ],
    };
    setGraphData(exampleData);
    toast.success('Data contoh berhasil dimuat!');
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        
        // Validate JSON structure
        if (!json.nodes || !Array.isArray(json.nodes)) {
          throw new Error('Invalid JSON: "nodes" array is required');
        }
        if (!json.links || !Array.isArray(json.links)) {
          throw new Error('Invalid JSON: "links" array is required');
        }

        // Validate nodes
        for (const node of json.nodes) {
          if (!node.id || !node.label) {
            throw new Error('Invalid node: "id" and "label" are required');
          }
        }

        // Validate edges
        for (const edge of json.links) {
          if (!edge.source || !edge.target) {
            throw new Error('Invalid edge: "source" and "target" are required');
          }
        }

        setGraphData(json);
        toast.success(`Network graph berhasil di-load!`, {
          description: `${json.nodes.length} nodes, ${json.links.length} edges`,
        });
      } catch (error: any) {
        console.error('Error parsing JSON:', error);
        toast.error('Gagal membaca file JSON', {
          description: error.message,
        });
      }
    };
    reader.readAsText(file);
  };

  const handleNodeClick = useCallback((node: any) => {
    setSelectedNode(node);
  }, []);

  const handleZoomIn = () => {
    if (graphRef.current) {
      graphRef.current.zoom(graphRef.current.zoom() * 1.2, 400);
    }
  };

  const handleZoomOut = () => {
    if (graphRef.current) {
      graphRef.current.zoom(graphRef.current.zoom() / 1.2, 400);
    }
  };

  const handleResetView = () => {
    if (graphRef.current) {
      graphRef.current.zoomToFit(400);
    }
  };

  const exportGraphAsJSON = () => {
    if (!graphData) return;
    const dataStr = JSON.stringify(graphData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `network-graph-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Network graph berhasil diexport!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-maroon-700 to-red-700 p-6 shadow-lg"
      >
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBackToDashboard}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
            >
              <Home className="w-5 h-5 text-white" />
            </button>
            <div>
              <h1 className="text-white text-2xl font-bold">Network Graph Visualization</h1>
              <p className="text-white/80 text-sm">Analisis Jaringan Akun Instagram</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {graphData && (
              <button
                onClick={exportGraphAsJSON}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all"
              >
                <Download className="w-4 h-4" />
                <span className="text-sm">Export JSON</span>
              </button>
            )}
            <label className="flex items-center gap-2 px-4 py-2 bg-white text-maroon-700 hover:bg-gray-100 rounded-lg cursor-pointer transition-all">
              <Upload className="w-4 h-4" />
              <span className="text-sm font-medium">Upload JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Graph Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-3 bg-white rounded-2xl shadow-lg overflow-hidden relative"
            style={{ height: '700px' }}
          >
            {!graphData ? (
              <div className="flex flex-col items-center justify-center h-full">
                <div className="p-6 bg-gray-100 rounded-full mb-6">
                  <Upload className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-gray-700 text-xl font-semibold mb-2">Belum Ada Data Network Graph</h3>
                <p className="text-gray-500 text-center mb-6 max-w-md">
                  Upload file JSON berisi nodes dan edges untuk melihat visualisasi network graph
                </p>
                <button
                  onClick={loadExampleData}
                  className="px-6 py-3 bg-maroon-600 hover:bg-maroon-700 text-white rounded-lg font-medium transition-all"
                >
                  Load Data Contoh
                </button>
              </div>
            ) : (
              <>
                <ForceGraph2D
                  ref={graphRef}
                  graphData={{
                    nodes: graphData.nodes.map((n) => ({ ...n })),
                    links: graphData.links.map((e) => ({
                      source: e.source,
                      target: e.target,
                      value: e.value || 1,
                    })),
                  }}
                  nodeLabel="label"
                  nodeColor={(node: any) => node.color}
                  nodeVal={(node: any) => node.size || 10}
                  linkColor={() => '#cbd5e1'}
                  linkWidth={(link: any) => link.value || 1}
                  onNodeClick={handleNodeClick}
                  nodeCanvasObject={(node: any, ctx, globalScale) => {
                    const label = node.label;
                    const fontSize = 12 / globalScale;
                    ctx.font = `${fontSize}px Sans-Serif`;
                    const textWidth = ctx.measureText(label).width;
                    const bckgDimensions = [textWidth, fontSize].map((n) => n + fontSize * 0.2);

                    ctx.fillStyle = node.color;
                    ctx.beginPath();
                    ctx.arc(node.x, node.y, node.size || 5, 0, 2 * Math.PI);
                    ctx.fill();

                    // Draw label
                    if (globalScale > 1.5) {
                      ctx.textAlign = 'center';
                      ctx.textBaseline = 'middle';
                      ctx.fillStyle = '#1f2937';
                      ctx.fillText(label, node.x, node.y + (node.size || 5) + 10);
                    }
                  }}
                  cooldownTicks={100}
                  onEngineStop={() => graphRef.current?.zoomToFit(400)}
                />

                {/* Controls */}
                <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                  <button
                    onClick={handleZoomIn}
                    className="p-3 bg-white shadow-lg rounded-lg hover:bg-gray-50 transition-colors"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={handleZoomOut}
                    className="p-3 bg-white shadow-lg rounded-lg hover:bg-gray-50 transition-colors"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-5 h-5 text-gray-700" />
                  </button>
                  <button
                    onClick={handleResetView}
                    className="p-3 bg-white shadow-lg rounded-lg hover:bg-gray-50 transition-colors"
                    title="Reset View"
                  >
                    <Maximize2 className="w-5 h-5 text-gray-700" />
                  </button>
                </div>
              </>
            )}
          </motion.div>

          {/* Side Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1 space-y-6"
          >
            {/* Legend */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-gray-900 font-semibold mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-maroon-600" />
                Legend
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-green-500"></div>
                  <span className="text-sm text-gray-700">Positive Sentiment</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-gray-500"></div>
                  <span className="text-sm text-gray-700">Neutral Sentiment</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-red-500"></div>
                  <span className="text-sm text-gray-700">Negative Sentiment</span>
                </div>
              </div>
            </div>

            {/* Node Details */}
            {selectedNode ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl shadow-lg p-6"
              >
                <h3 className="text-gray-900 font-semibold mb-4">Detail Node</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500 uppercase">Username</label>
                    <p className="text-gray-900 font-medium">@{selectedNode.label}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase">Sentiment</label>
                    <div className="flex items-center gap-2 mt-1">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: selectedNode.color }}
                      ></div>
                      <span className="text-gray-900 capitalize">{selectedNode.sentiment}</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase">Size</label>
                    <p className="text-gray-900">{selectedNode.size}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 uppercase">Group</label>
                    <p className="text-gray-900">Group {selectedNode.group}</p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-gray-900 font-semibold mb-4">Detail Node</h3>
                <p className="text-gray-500 text-sm text-center py-8">
                  Klik pada node untuk melihat detail
                </p>
              </div>
            )}

            {/* Statistics */}
            {graphData && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-gray-900 font-semibold mb-4">Statistik</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Nodes:</span>
                    <span className="text-gray-900 font-semibold">{graphData.nodes.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total Edges:</span>
                    <span className="text-gray-900 font-semibold">{graphData.links.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Avg Connections:</span>
                    <span className="text-gray-900 font-semibold">
                      {(graphData.links.length / graphData.nodes.length).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {/* Info Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 bg-blue-50 border-2 border-blue-200 rounded-xl p-6"
        >
          <h3 className="text-blue-900 font-semibold mb-3 flex items-center gap-2">
            <Info className="w-5 h-5" />
            Format JSON untuk Upload
          </h3>
          <p className="text-blue-800 text-sm mb-3">
            File JSON harus memiliki struktur berikut:
          </p>
          <pre className="bg-white p-4 rounded-lg text-xs overflow-x-auto border border-blue-200">
{`{
  "nodes": [
    {
      "id": "1",
      "label": "user_name",
      "group": 1,
      "size": 20,
      "sentiment": "positive|neutral|negative",
      "color": "#10B981|#6B7280|#EF4444",
      "val": 20
    }
  ],
  "links": [
    {
      "source": "1",
      "target": "2",
      "value": 5
    }
  ]
}`}
          </pre>
        </motion.div>
      </div>
    </div>
  );
}