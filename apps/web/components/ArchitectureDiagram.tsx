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
  const edges = spec.edgeLabels;

  return (
    <div
      className="pipeline-frame"
      role="group"
      aria-label={`${title} architecture flow`}
    >
      <div className="pipeline-grid">
        {nodes.map((node, idx) => (
          <div key={node.code} className="pipeline-step">
            <div className="pipeline-node">
              <div className="pipeline-node-top">
                <span className="pipeline-code">{node.code}</span>
                {idx < nodes.length - 1 ? (
                  <span className="pipeline-step-idx" aria-hidden="true">
                    0{idx + 1} → 0{idx + 2}
                  </span>
                ) : (
                  <span className="pipeline-step-idx" aria-hidden="true">
                    0{idx + 1}
                  </span>
                )}
              </div>
              <span className="pipeline-title">{node.label}</span>
              <span className="pipeline-sub">{node.sublabel}</span>
            </div>

            {idx < nodes.length - 1 ? (
              <div className="pipeline-connector" aria-hidden="true">
                {edges[idx] ? (
                  <span className="pipeline-edge-label">{edges[idx]}</span>
                ) : null}
                <span className="pipeline-arrow-h">→</span>
                <span className="pipeline-arrow-v">↓</span>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
