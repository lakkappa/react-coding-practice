import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  console.log('component rendered');
  return (
    <div>
      This is Counter Component
      <h3>Count values: {count}</h3>
      <div>
        <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
        <button onClick={() => setCount((prev) => prev - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}
export default Counter;
