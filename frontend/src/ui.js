import { useCallback, useRef, useState } from "react";
import ReactFlow, { Controls, Background } from "reactflow";
import "reactflow/dist/style.css";
import { useStore } from "./store";

import { InputNode } from "./nodes_temp/InputNode";
import { LLMNode } from "./nodes_temp/LLMNode";
import { OutputNode } from "./nodes_temp/OutputNode";
import { TextNode } from "./nodes_temp/TextNode";

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
};

export const PipelineUI = () => {
  const wrapperRef = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes,
    edges,
    addNode,
    getNodeID,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore();

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const data = event.dataTransfer.getData("application/reactflow");
      if (!data || !reactFlowInstance) return;

      const { nodeType } = JSON.parse(data);
      if (!nodeType) return;

      const bounds = wrapperRef.current.getBoundingClientRect();

      const position = reactFlowInstance.project({
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
      });

      const nodeId = getNodeID(nodeType);

      addNode({
        id: nodeId,
        type: nodeType,
        position,
        data: { id: nodeId, nodeType },
      });
    },
    [reactFlowInstance, addNode, getNodeID]
  );

  return (
    <div ref={wrapperRef} style={{ height: "70vh" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={(e) => e.preventDefault()}
        onInit={setReactFlowInstance}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
};
