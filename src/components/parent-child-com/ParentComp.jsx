import { useState } from 'react';
import ChildComp from './ChildComp';

function ParentComp() {
  const [extraSalary, setExtraSalary] = useState(0);

  const Person = {
    name: 'lakkappa',
    age: 20,
    salary: 200000,
  };

  const handleVariablePay = (amount) => {
    setExtraSalary(amount);
  };

  return (
    <div>
      <h3>ParentComponent</h3>
      <ChildComp person={Person} variablePay={handleVariablePay} />
      <h3>Full Salary: {Person.salary + extraSalary}</h3>
    </div>
  );
}

export default ParentComp;
