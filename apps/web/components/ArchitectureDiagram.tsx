import type { ArchitectureDiagramSpec } from "../lib/types";

type ArchitectureDiagramProps = {
  title: string;
  spec: ArchitectureDiagramSpec;
};

export default function ArchitectureDiagram({
  title,
  spec,
}: ArchitectureDiagramProps) {
  const nodes = spec.nodes.slice(0, 3);
  const edge0 = spec.edgeLabels[0] ?? "";
  const edge1 = spec.edgeLabels[1] ?? "";

  return (
    <div className="diagram-frame">
      <svg
        viewBox="0 0 600 108"
        className="diagram-svg"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <marker
            id="hs-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        {nodes.map((node, idx) => {
          const x = idx * 212 + 4;
          return (
            <g key={node.code}>
              <rect
                x={x}
                y={12}
                width={168}
                height={84}
                rx={2}
                className="diagram-node-box"
              />
              <text x={x + 12} y={32} className="diagram-node-code">
                {node.code}
              </text>
              <text x={x + 12} y={54} className="diagram-node-title">
                {node.label}
              </text>
              <text x={x + 12} y={76} className="diagram-node-sub">
                {node.sublabel}
              </text>
            </g>
          );
        })}

        <line
          x1={174}
          y1={54}
          x2={212}
          y2={54}
          className="diagram-edge"
          markerEnd="url(#hs-arrow)"
        />
        <text x={194} y={42} textAnchor="middle" className="diagram-edge-label">
          {edge0}
        </text>

        <line
          x1={386}
          y1={54}
          x2={424}
          y2={54}
          className="diagram-edge"
          markerEnd="url(#hs-arrow)"
        />
        <text x={406} y={42} textAnchor="middle" className="diagram-edge-label">
          {edge1}
        </text>
      </svg>
    </div>
  );
}
