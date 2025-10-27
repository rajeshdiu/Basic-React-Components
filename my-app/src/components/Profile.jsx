function Profile() {
  const Info = ({ name }) => <h2>{name}</h2>;

  return (
    <div>
      <h1>Profile Info</h1>
      <Info name="Rajesh" />
    </div>
  );
}

export default Profile;
