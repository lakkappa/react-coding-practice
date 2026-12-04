import { useState } from 'react';

export default function Toggle() {
  const [show, setShow] = useState(false);
  return (
    <div>
      <h3>Create a toggle button to show/hide a paragraph</h3>
      <button onClick={() => setShow((prev) => !prev)}>
        {show ? 'Hide' : 'Show'}
      </button>
      {show && (
        <p>
          This toggle button to show/hide a paragraph. Conditional rendering
        </p>
      )}
    </div>
  );
}
