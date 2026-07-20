import React, { useMemo } from 'react';
import { ReactFlow, Controls, Background } from '@xyflow/react';
import type { Node, Edge } from '@xyflow/react';
import { curriculumOntology } from '../../data/ontology';

export const KnowledgeGraphViewer: React.FC = () => {
  const { nodes, edges } = useMemo(() => {
    const nodeMap = new Map<string, Node>();
    const edgesList: Edge[] = [];

    const addNode = (id: string, isRoot = false) => {
      if (!nodeMap.has(id)) {
        nodeMap.set(id, {
          id,
          position: { x: 0, y: 0 },
          data: { label: id },
          type: 'default',
          className: isRoot ? 'highlighted' : '',
        });
      }
    };

    curriculumOntology.forEach((triple, index) => {
      addNode(triple.subject, true);
      
      const objects = Array.isArray(triple.object) ? triple.object : [triple.object];
      objects.forEach((obj, objIndex) => {
        addNode(obj);
        edgesList.push({
          id: `e-${index}-${objIndex}`,
          source: triple.subject,
          target: obj,
          label: triple.predicate,
          animated: true,
          style: { stroke: 'rgba(255,255,255,0.3)' },
          labelStyle: { fill: '#94a3b8', fontSize: 10, fontWeight: 600 },
          labelBgStyle: { fill: '#1e293b' },
        });
      });
    });

    // Circular/Grid Layout Approximation
    const nodesList = Array.from(nodeMap.values());
    nodesList.forEach((node, i) => {
      node.position = {
        x: (i % 6) * 200,
        y: Math.floor(i / 6) * 120,
      };
    });

    return { nodes: nodesList, edges: edgesList };
  }, []);

  return (
    <div style={{ width: '100%', height: '100%' }}>
      <ReactFlow nodes={nodes} edges={edges} fitView>
        <Background color="#ffffff" gap={16} size={1} />
        <Controls style={{ background: '#1e293b', border: '1px solid #334155' }} />
      </ReactFlow>
    </div>
  );
};
