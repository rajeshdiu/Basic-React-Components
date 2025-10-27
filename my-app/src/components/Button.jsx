function Button({ text, color }) {
  return (
    <button
      style={{
        backgroundColor: color,
        color: "white",
        border: "none",
        padding: "10px 15px",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      {text}
    </button>
  );
}

Button.defaultProps = {
  text: "Click Me",
  color: "blue",
};

export default Button;
