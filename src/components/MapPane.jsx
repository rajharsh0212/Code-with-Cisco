// src/components/MapPane.jsx
// Left half of level screen: overworld map + SVG edges + PNG sprites + attack overlays.
// All content is static hardcoded data — no user input rendered. XSS N/A.

/**
 * MapPane props:
 *  level        {object}  full level data
 *  securedEdges {Set}     edge IDs already secured (from past levels)
 *  securedNodes {Set}     node IDs already secured
 *  isActive     {boolean} whether current level is active (shows attack overlays)
 *  answered     {boolean} whether the current level was answered correctly
 */
export default function MapPane({ level, securedEdges, securedNodes, isActive, answered }) {
  const { mapAssets } = level;

  return (
    <div className="map-pane">
      <img
        src="/overworld.png"
        alt="KGRN Corporate Network Map"
        className="map-bg"
        draggable="false"
      />

      {/* SVG edge + node overlay */}
      <svg className="map-svg" aria-hidden="true">
        {/* Edges */}
        {mapAssets.edges.map((edge) => {
          const secured = securedEdges.has(edge.id);
          const cls = secured
            ? 'map-edge map-edge--secured'
            : isActive
              ? 'map-edge map-edge--attack'
              : 'map-edge';
          return (
            <line
              key={edge.id}
              className={cls}
              x1={edge.x1} y1={edge.y1}
              x2={edge.x2} y2={edge.y2}
            />
          );
        })}

        {/* Nodes */}
        {mapAssets.nodes.map((node) => {
          if (node.sprite) return null; // rendered as img below
          const secured = securedNodes.has(node.id);
          const r = node.isHQ ? 10 : 7;
          const cls = secured
            ? 'map-node map-node--secured'
            : node.isHQ
              ? 'map-node map-node--hq'
              : 'map-node map-node--site';
          return (
            <g key={node.id}>
              <circle className={cls} cx={node.cx} cy={node.cy} r={r} />
              <text className="map-node-label" x={node.cx} y={`calc(${node.cy} + 18px)`}>
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* PNG node sprites */}
      {mapAssets.nodes.filter(n => n.sprite).map((node) => (
        <img
          key={node.id}
          src={node.sprite}
          alt={node.label}
          className="map-sprite map-sprite--node"
          style={{ left: node.cx, top: node.cy }}
          title={node.label}
        />
      ))}

      {/* Attack vector overlays — only shown if level is active and not yet answered correctly */}
      {isActive && !answered && mapAssets.attackOverlays.map((ov, i) => (
        <img
          key={i}
          src={ov.sprite}
          alt="Attack vector"
          className="map-sprite map-sprite--attack"
          style={{ left: ov.cx, top: ov.cy, width: ov.size, height: ov.size }}
        />
      ))}

      {/* Challenge modal — shown in the center of the map (Level 3) */}
      {isActive && mapAssets.challengeModal && !answered && (
        <div className="map-modal-overlay">
          <img
            src={mapAssets.challengeModal}
            alt="Challenge visual"
            className="map-modal-img"
          />
        </div>
      )}

      {/* Level secured overlay flash */}
      {answered && (
        <div className="map-secured-flash" aria-hidden="true">
          <span className="map-secured-flash__text">LINK SECURED</span>
        </div>
      )}
    </div>
  );
}
