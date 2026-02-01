import { BaseNode } from "./BaseNode";
export const InputNode = ({ id }) => {
  return (
    <BaseNode
      title="Input"
      outputs={[`${id}-value`]}
    >
      <input
        type="text"
        placeholder="Input name"
        style={{ width: "100%" }}
      />
    </BaseNode>
  );
};
