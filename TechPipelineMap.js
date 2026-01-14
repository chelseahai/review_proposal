const { useState, useRef } = React;

const TechPipelineMap = () => {
    // Editable data for pipeline stages
    const [stages, setStages] = useState([
        {
            id: 'body-input',
            label: 'Body Input',
            x: 150,
            y: 100,
            color: '#111111',
            width: 120,
            height: 80
        },
        {
            id: 'context-input',
            label: 'Context Input',
            x: 350,
            y: 100,
            color: '#111111',
            width: 120,
            height: 80
        },
        {
            id: 'data-processing',
            label: 'Data Processing',
            x: 550,
            y: 100,
            color: '#111111',
            width: 120,
            height: 80
        },
        {
            id: 'garment-engine',
            label: 'Garment Engine',
            x: 750,
            y: 100,
            color: '#111111',
            width: 120,
            height: 80
        },
        {
            id: 'fabrication',
            label: '3D Printing',
            x: 950,
            y: 100,
            color: '#111111',
            width: 120,
            height: 80
        }
    ]);

    const [connections, setConnections] = useState([
        { from: 'body-input', to: 'context-input' },
        { from: 'context-input', to: 'data-processing' },
        { from: 'data-processing', to: 'garment-engine' },
        { from: 'garment-engine', to: 'fabrication' }
    ]);

    const [editingStage, setEditingStage] = useState(null);
    const [selectedStage, setSelectedStage] = useState(null);
    const svgRef = useRef(null);

    // Handle stage drag
    const handleMouseDown = (stageId, e) => {
        e.preventDefault();
        setSelectedStage(stageId);
        
        const startX = e.clientX;
        const startY = e.clientY;
        const stage = stages.find(s => s.id === stageId);
        const startStageX = stage.x;
        const startStageY = stage.y;

        const handleMouseMove = (e) => {
            const deltaX = e.clientX - startX;
            const deltaY = e.clientY - startY;
            
            setStages(prevStages => 
                prevStages.map(s => 
                    s.id === stageId 
                        ? { ...s, x: startStageX + deltaX, y: startStageY + deltaY }
                        : s
                )
            );
        };

        const handleMouseUp = () => {
            document.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseup', handleMouseUp);
        };

        document.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseup', handleMouseUp);
    };

    // Handle double-click to edit label
    const handleDoubleClick = (stageId) => {
        setEditingStage(stageId);
    };

    // Calculate connection path
    const getConnectionPath = (fromId, toId) => {
        const fromStage = stages.find(s => s.id === fromId);
        const toStage = stages.find(s => s.id === toId);
        
        if (!fromStage || !toStage) return '';
        
        const x1 = fromStage.x + fromStage.width;
        const y1 = fromStage.y + fromStage.height / 2;
        const x2 = toStage.x;
        const y2 = toStage.y + toStage.height / 2;
        
        const midX = (x1 + x2) / 2;
        
        return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
    };

    return (
        <div className="tech-pipeline-map-wrapper">
            <svg
                ref={svgRef}
                viewBox="0 0 1200 300"
                className="tech-pipeline-svg"
                preserveAspectRatio="xMidYMid meet"
            >
                {/* Connection lines */}
                <g className="connections">
                    {connections.map((conn, index) => (
                        <path
                            key={`${conn.from}-${conn.to}-${index}`}
                            d={getConnectionPath(conn.from, conn.to)}
                            stroke="#111111"
                            strokeWidth="2"
                            fill="none"
                            strokeDasharray="5,5"
                            markerEnd="url(#arrowhead)"
                        />
                    ))}
                </g>

                {/* Arrow marker definition */}
                <defs>
                    <marker
                        id="arrowhead"
                        markerWidth="10"
                        markerHeight="10"
                        refX="9"
                        refY="3"
                        orient="auto"
                    >
                        <polygon
                            points="0 0, 10 3, 0 6"
                            fill="#111111"
                        />
                    </marker>
                </defs>

                {/* Pipeline stages */}
                {stages.map((stage) => (
                    <g
                        key={stage.id}
                        className={`pipeline-stage ${selectedStage === stage.id ? 'selected' : ''}`}
                        onMouseDown={(e) => handleMouseDown(stage.id, e)}
                        onDoubleClick={() => handleDoubleClick(stage.id)}
                    >
                        {/* Stage rectangle */}
                        <rect
                            x={stage.x}
                            y={stage.y}
                            width={stage.width}
                            height={stage.height}
                            fill="transparent"
                            stroke={stage.color}
                            strokeWidth="2"
                            rx="4"
                            className="stage-rect"
                        />
                        
                        {/* Stage label */}
                        {editingStage === stage.id ? (
                            <foreignObject
                                x={stage.x}
                                y={stage.y + stage.height / 2 - 12}
                                width={stage.width}
                                height={24}
                            >
                                <input
                                    type="text"
                                    value={stage.label}
                                    onChange={(e) => {
                                        setStages(prevStages =>
                                            prevStages.map(s =>
                                                s.id === stage.id ? { ...s, label: e.target.value } : s
                                            )
                                        );
                                    }}
                                    onBlur={() => setEditingStage(null)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            setEditingStage(null);
                                        }
                                    }}
                                    autoFocus
                                    className="stage-label-input"
                                    style={{
                                        width: '100%',
                                        textAlign: 'center',
                                        border: 'none',
                                        background: 'transparent',
                                        fontFamily: 'var(--font-primary)',
                                        fontSize: '14px',
                                        color: '#111111',
                                        outline: '1px solid #111111',
                                        padding: '4px'
                                    }}
                                />
                            </foreignObject>
                        ) : (
                            <text
                                x={stage.x + stage.width / 2}
                                y={stage.y + stage.height / 2}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fill={stage.color}
                                className="stage-label"
                                style={{
                                    fontFamily: 'var(--font-primary)',
                                    fontSize: '14px',
                                    fontWeight: '300',
                                    pointerEvents: 'none',
                                    userSelect: 'none'
                                }}
                            >
                                {stage.label}
                            </text>
                        )}
                    </g>
                ))}
            </svg>

            {/* Edit mode indicator */}
            <div className="pipeline-map-info">
                <p style={{ fontSize: '12px', color: '#666', marginTop: '10px', textAlign: 'center' }}>
                    Double-click labels to edit • Drag stages to reposition
                </p>
            </div>
        </div>
    );
};

// Initialize the component when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const rootElement = document.getElementById('tech-pipeline-map-root');
    if (rootElement) {
        const root = ReactDOM.createRoot(rootElement);
        root.render(<TechPipelineMap />);
    }
});

