import { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";
import "./TextNode.css";

export const TextNode = ({ id }) => {
  const [text, setText] = useState("");
  const [variables, setVariables] = useState([]);

  useEffect(() => {
    const regex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [...text.matchAll(regex)].map(m => m[1]);
    setVariables(matches);
  }, [text]);

  return (
    <div className="text-node">
      <strong>Text</strong>

      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{ top: `${((index + 1) / (variables.length + 1)) * 100}%` }}
        />
      ))}

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type text with {{variables}}"
      />

      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
      />
    </div>
  );
};
