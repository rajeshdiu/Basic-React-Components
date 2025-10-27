function Product(props) {
  return (
    <div>
      <h1>My Products</h1>
      <h3>{props.title}</h3>
      <p>Price: ₹{props.price}</p>
    </div>
  );
}

export default Product;
