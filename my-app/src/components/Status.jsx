function Status({ isOnline }) {
  return (
    <p>
      User is{" "}
      {isOnline ? (
        <span style={{ color: "green" }}>Online</span>
      ) : (
        <span style={{ color: "red" }}>Offline</span>
      )}
    </p>
  );
}

export default Status;
