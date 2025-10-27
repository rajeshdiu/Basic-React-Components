function About({ name, dept, city }) {
  return (
    <article>
      <h1>My Introduction</h1>
      <ol>
        <li>Name: {name}</li>
        <li>Department: {dept}</li>
        <li>City: {city}</li>
      </ol>
    </article>
  );
}

export default About;
