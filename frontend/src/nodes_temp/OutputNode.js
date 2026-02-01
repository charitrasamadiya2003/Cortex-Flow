import { BaseNode } from "./BaseNode";

export const OutputNode = ({ id }) => {
  return (
    <BaseNode title="Output" inputs={[`${id}-value`]}>
      <input type="text" placeholder="Output name" style={{ width: "100%" }} />
    </BaseNode>
  );
};
