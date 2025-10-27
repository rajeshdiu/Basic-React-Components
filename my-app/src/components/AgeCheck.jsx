function AgeCheck({ name, age, city }) {
  const getCategory = () => {
    if (age < 13) return "Child";
    if (age < 18) return "Teenager";
    if (age < 60) return "Adult";
    return "Senior Citizen";
  };

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        borderRadius: "10px",
      }}
    >
      <h2>Personal Info</h2>
      <ul>
        <li>Name: {name}</li>
        <li>Age: {age}</li>
        <li>City: {city}</li>
      </ul>
      <p>
        <strong>Category:</strong> {getCategory()}
      </p>
    </div>
  );
}

export default AgeCheck;
