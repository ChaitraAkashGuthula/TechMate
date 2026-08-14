'use client';

import React, { useState, useMemo, useCallback } from 'react';
import {
  ReactFlow,
  MiniMap,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  MarkerType,
  BackgroundVariant,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { Subject, Unit, Topic } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, BookOpen, ExternalLink, Zap, Layers } from 'lucide-react';
import Link from 'next/link';

interface Props {
  subject?: Subject;
  units: Unit[];
  topics: Topic[];
  completedTopicIds?: string[];
  onToggleComplete?: (topicId: string) => void;
}

type MapSize = 'Small' | 'Medium' | 'Detailed';

export function InteractiveConceptMap({
  subject,
  units,
  topics,
  completedTopicIds = [],
  onToggleComplete,
}: Props) {
  const [mapSize, setMapSize] = useState<MapSize>('Medium');
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  // Generate nodes & edges based on map size and syllabus hierarchy
  const { initialNodes, initialEdges } = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    // Root Node (Subject)
    const rootId = 'root-subject';
    nodes.push({
      id: rootId,
      position: { x: 350, y: 30 },
      data: { label: subject ? subject.name : 'Curriculum Architecture' },
      style: {
        background: '#09090b',
        color: '#ffffff',
        border: '2px solid #27272a',
        padding: '12px 20px',
        fontWeight: 'bold',
        fontSize: '14px',
        width: 260,
        textAlign: 'center',
      },
    });

    // Determine max units & topics based on map size setting
    let maxUnits = units.length;
    let maxTopicsPerUnit = 4;
    if (mapSize === 'Small') {
      maxUnits = Math.min(units.length, 2);
      maxTopicsPerUnit = 2;
    } else if (mapSize === 'Medium') {
      maxUnits = Math.min(units.length, 3);
      maxTopicsPerUnit = 3;
    } else {
      maxUnits = units.length;
      maxTopicsPerUnit = 5;
    }

    const activeUnits = units.slice(0, maxUnits);

    activeUnits.forEach((unit, uIdx) => {
      const unitNodeId = `unit-${unit.id}`;
      const unitX = 100 + uIdx * 320;
      const unitY = 160;

      nodes.push({
        id: unitNodeId,
        position: { x: unitX, y: unitY },
        data: { label: `Unit ${unit.unitNumber}: ${unit.title}` },
        style: {
          background: '#f4f4f5',
          color: '#18181b',
          border: '1.5px solid #d4d4d8',
          padding: '10px 16px',
          fontWeight: 600,
          fontSize: '12px',
          width: 220,
          textAlign: 'center',
        },
      });

      edges.push({
        id: `e-${rootId}-${unitNodeId}`,
        source: rootId,
        target: unitNodeId,
        animated: true,
        style: { stroke: '#71717a', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#71717a' },
      });

      // Topics for this unit
      const unitTopics = topics
        .filter(t => t.unitId === unit.id)
        .slice(0, maxTopicsPerUnit);

      unitTopics.forEach((topic, tIdx) => {
        const topicNodeId = `topic-${topic.id}`;
        const topicX = unitX - 30 + tIdx * 130;
        const topicY = unitY + 140;

        const isCompleted = completedTopicIds.includes(topic.id);

        nodes.push({
          id: topicNodeId,
          position: { x: topicX, y: topicY },
          data: { topic, label: topic.title },
          style: {
            background: isCompleted ? '#f0fdf4' : '#ffffff',
            color: isCompleted ? '#166534' : '#09090b',
            border: isCompleted ? '2px solid #22c55e' : '1px solid #e4e4e7',
            padding: '8px 12px',
            fontSize: '11px',
            fontWeight: 500,
            width: 140,
            textAlign: 'center',
            cursor: 'pointer',
          },
        });

        edges.push({
          id: `e-${unitNodeId}-${topicNodeId}`,
          source: unitNodeId,
          target: topicNodeId,
          style: { stroke: isCompleted ? '#22c55e' : '#a1a1aa', strokeWidth: 1.5 },
        });

        // Subtopics / Key points if detailed
        if (mapSize === 'Detailed' && topic.keyConcepts && topic.keyConcepts.length > 0) {
          const subId = `sub-${topic.id}-0`;
          nodes.push({
            id: subId,
            position: { x: topicX, y: topicY + 90 },
            data: { label: topic.keyConcepts[0].split(':')[0] },
            style: {
              background: '#fafafa',
              color: '#52525b',
              border: '1px dashed #d4d4d8',
              padding: '4px 8px',
              fontSize: '10px',
              width: 120,
              textAlign: 'center',
            },
          });

          edges.push({
            id: `e-${topicNodeId}-${subId}`,
            source: topicNodeId,
            target: subId,
            style: { stroke: '#d4d4d8', strokeDasharray: '4 4' },
          });
        }
      });
    });

    return { initialNodes: nodes, initialEdges: edges };
  }, [subject, units, topics, mapSize, completedTopicIds]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync state on mapSize changes
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      if (node.data?.topic) {
        setSelectedTopic(node.data.topic as Topic);
      }
    },
    []
  );

  return (
    <div className="relative w-full h-[600px] bg-zinc-50 border border-zinc-200 rounded-2xl overflow-hidden shadow-card">
      {/* Controls Bar */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-zinc-200 shadow-subtle">
        <span className="text-xs font-semibold text-zinc-600 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5" /> Map Size:
        </span>
        {(['Small', 'Medium', 'Detailed'] as MapSize[]).map(size => (
          <button
            key={size}
            onClick={() => setMapSize(size)}
            className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
              mapSize === size
                ? 'bg-zinc-900 text-white shadow-subtle'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            {size}
          </button>
        ))}
      </div>

      {/* React Flow Viewport */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={1.8}
      >
        <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#e4e4e7" />
        <Controls />
        <MiniMap
          nodeStrokeWidth={3}
          zoomable
          pannable
          className="!bg-white !border !border-zinc-200 !rounded-lg"
        />
      </ReactFlow>

      {/* Topic Detail Drawer (Desktop overlay & Mobile bottom sheet) */}
      {selectedTopic && (
        <div className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-96 z-20 bg-white border border-zinc-200 rounded-2xl p-5 shadow-2xl animate-fade-in max-h-[80%] overflow-y-auto">
          <div className="flex items-start justify-between">
            <div>
              <Badge variant={selectedTopic.difficulty === 'Easy' ? 'green' : selectedTopic.difficulty === 'Medium' ? 'amber' : 'red'}>
                {selectedTopic.difficulty}
              </Badge>
              <h4 className="text-base font-bold text-zinc-900 mt-1">{selectedTopic.title}</h4>
            </div>
            <button
              onClick={() => setSelectedTopic(null)}
              className="text-zinc-400 hover:text-zinc-700 text-sm font-bold p-1"
            >
              ✕
            </button>
          </div>

          <p className="text-xs text-zinc-600 mt-2 line-clamp-3 leading-relaxed">
            {selectedTopic.simpleExplanation}
          </p>

          {selectedTopic.keyConcepts && selectedTopic.keyConcepts.length > 0 && (
            <div className="mt-3">
              <span className="text-[11px] font-semibold text-zinc-400 uppercase tracking-wider">Key Concepts:</span>
              <ul className="mt-1 space-y-1 text-xs text-zinc-700">
                {selectedTopic.keyConcepts.slice(0, 2).map((kc, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400"></span>
                    <span>{kc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-4 pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
            {onToggleComplete && (
              <Button
                variant={completedTopicIds.includes(selectedTopic.id) ? 'secondary' : 'outline'}
                size="sm"
                onClick={() => onToggleComplete(selectedTopic.id)}
                className="gap-1.5"
              >
                <CheckCircle2 className={`w-3.5 h-3.5 ${completedTopicIds.includes(selectedTopic.id) ? 'text-emerald-600' : ''}`} />
                <span>{completedTopicIds.includes(selectedTopic.id) ? 'Completed' : 'Mark Done'}</span>
              </Button>
            )}

            <Link href={`/topics/${selectedTopic.id}`}>
              <Button size="sm" className="gap-1">
                <span>Study Topic</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
