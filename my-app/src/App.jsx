import Welcome from "./components/Welcome";
import UserCard from "./components/UserCard";
import Product from "./components/Product";
import Greeting from "./components/Greeting";
import Status from "./components/Status";
import Profile from "./components/Profile";
import Counter from "./components/Counter";
import Card from "./components/Card";
import Button from "./components/Button";
import AgeCheck from "./components/AgeCheck";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <Welcome />
      <UserCard name="Rajesh" age={25} />
      <Product title="Laptop" price={65000} />
      <Greeting name="Meena" />
      <Status isOnline={true} />
      <Profile />
      <Counter />
      <Card>
        <h2>Inside Card</h2>
        <p>This content is passed as children.</p>
      </Card>
      <Button text="Submit" color="green" />
      <AgeCheck name="Rajesh" age={25} city="Dhaka" />
    </div>
  );
}

export default App;
