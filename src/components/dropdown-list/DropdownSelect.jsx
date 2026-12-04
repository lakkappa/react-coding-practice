import { useState } from 'react';

function DropdownSelect() {
  const [selected, setSelected] = useState('');
  return (
    <div>
      <h2>Display Selected Dropdown List</h2>
      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="React">React</option>
        <option value="Vue">Vue</option>
        <option value="Angular">Angular</option>
        <option value="Node">Node</option>
      </select>
      <h3>Display List:{selected}</h3>
    </div>
  );
}

export default DropdownSelect;
