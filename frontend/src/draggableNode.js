export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType: type }),
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      style={{
        cursor: "grab",
        padding: "10px",
        borderRadius: "6px",
        background: "#1C2536",
        color: "#fff",
        textAlign: "center",
        minWidth: "80px",
      }}
    >
      {label}
    </div>
  );
};
