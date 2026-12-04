function ChildComp(props) {
  const { name, age, salary } = props.person;
  const variablePay = 50000;

  const addExtraPay = () => {
    props.variablePay(variablePay);
  };

  return (
    <div>
      <h3>ChildComp Details</h3>
      <p>{name}</p>
      <p>{age}</p>
      <p>{salary}</p>
      <br />
      <br />
      <div>
        <h2>Add more Salary</h2>
        <button onClick={addExtraPay}>Get VariablePay</button>
      </div>
    </div>
  );
}

export default ChildComp;
