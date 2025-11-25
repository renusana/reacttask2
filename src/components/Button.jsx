// Task 11:

function AlertButton({ onClick, bgColor }) {
  return (
    <button 
      onClick={onClick}
      style={{ 
        backgroundColor: bgColor, 
        color: "white", 
        padding: "20px 30px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      Click Me
    </button>
  );
}

export default AlertButton;
