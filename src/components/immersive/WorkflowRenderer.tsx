"use client";

import { motion } from "framer-motion";
import styles from "./WorkflowRenderer.module.css";
import type { WorkflowNode, WorkflowConnection } from "@/data/projects";

interface WorkflowRendererProps {
  nodes: WorkflowNode[];
  connections: WorkflowConnection[];
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

export default function WorkflowRenderer({ nodes, connections, colors }: WorkflowRendererProps) {
  return (
    <div className={styles.container}>
      <svg className={styles.connections}>
        {connections.map((conn, index) => {
          const fromNode = nodes.find(n => n.id === conn.from);
          const toNode = nodes.find(n => n.id === conn.to);
          
          if (!fromNode || !toNode) return null;
          
          const x1 = fromNode.position.x + 100;
          const y1 = fromNode.position.y + 30;
          const x2 = toNode.position.x;
          const y2 = toNode.position.y + 30;
          
          const midX = (x1 + x2) / 2;
          
          return (
            <g key={index}>
              <motion.path
                d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                stroke={colors.primary}
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ duration: 1, delay: index * 0.1 }}
              />
              {conn.label && (
                <text
                  x={midX}
                  y={(y1 + y2) / 2 - 10}
                  className={styles.connectionLabel}
                  fill={colors.primary}
                >
                  {conn.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      
      <div className={styles.nodes}>
        {nodes.map((node, index) => (
          <motion.div
            key={node.id}
            className={styles.node}
            style={{
              left: node.position.x,
              top: node.position.y,
              borderColor: node.color,
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
          >
            <div className={styles.nodeIcon} style={{ background: node.color }}>
              {node.icon}
            </div>
            <div className={styles.nodeContent}>
              <div className={styles.nodeType}>{node.type}</div>
              <div className={styles.nodeLabel}>{node.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
