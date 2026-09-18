"use client";

import { motion } from "framer-motion";

const nodes = [
  { id: "n1", x: 60, y: 90, r: 4 },
  { id: "n2", x: 180, y: 40, r: 3 },
  { id: "n3", x: 260, y: 130, r: 5 },
  { id: "n4", x: 130, y: 200, r: 3 },
  { id: "n5", x: 340, y: 60, r: 3 },
  { id: "n6", x: 380, y: 190, r: 4 },
  { id: "n7", x: 240, y: 250, r: 3 },
  { id: "n8", x: 40, y: 220, r: 3 },
  { id: "n9", x: 320, y: 300, r: 4 },
  { id: "n10", x: 150, y: 320, r: 3 },
];

const edges: [string, string][] = [
  ["n1", "n2"],
  ["n2", "n3"],
  ["n3", "n5"],
  ["n2", "n4"],
  ["n4", "n7"],
  ["n3", "n6"],
  ["n5", "n6"],
  ["n6", "n9"],
  ["n7", "n9"],
  ["n7", "n10"],
  ["n1", "n8"],
  ["n8", "n4"],
  ["n4", "n1"],
];

function findNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export default function NetworkVisual() {
  return (
    <div className="relative w-full aspect-square max-w-[440px] mx-auto">
      <div className="absolute inset-0 rounded-full bg-refer-yellow/10 blur-[90px]" />
      <svg
        viewBox="0 0 420 380"
        className="relative w-full h-full"
        role="img"
        aria-label="Abstract diagram of connected nodes representing a technology ecosystem"
      >
        <rect
          x="0.5"
          y="0.5"
          width="419"
          height="379"
          rx="16"
          fill="none"
          stroke="rgba(245,243,238,0.08)"
        />
        {[...Array(5)].map((_, i) => (
          <line
            key={`v-${i}`}
            x1={(i + 1) * 70}
            y1="0"
            x2={(i + 1) * 70}
            y2="380"
            stroke="rgba(245,243,238,0.04)"
          />
        ))}
        {[...Array(4)].map((_, i) => (
          <line
            key={`h-${i}`}
            x1="0"
            y1={(i + 1) * 76}
            x2="420"
            y2={(i + 1) * 76}
            stroke="rgba(245,243,238,0.04)"
          />
        ))}

        {edges.map(([a, b], i) => {
          const from = findNode(a);
          const to = findNode(b);
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="#F5C542"
              strokeOpacity={0.28}
              strokeWidth={1}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.28 }}
              transition={{ duration: 1.2, delay: 0.4 + i * 0.05, ease: "easeOut" }}
            />
          );
        })}

        {nodes.map((n, i) => (
          <motion.circle
            key={n.id}
            cx={n.x}
            cy={n.y}
            r={n.r}
            fill={i === 2 || i === 5 ? "#F5C542" : "#F5F3EE"}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.06 }}
          />
        ))}

        <motion.circle
          cx={findNode("n3").x}
          cy={findNode("n3").y}
          r={11}
          fill="none"
          stroke="#F5C542"
          strokeWidth={1}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0.5, 0, 0.5], scale: [0.9, 1.4, 0.9] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}
