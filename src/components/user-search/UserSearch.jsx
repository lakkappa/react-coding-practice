import { useState } from 'react';

function UserSearch() {
  const [search, setSearch] = useState('');
  const users = [
    { id: 1, name: 'Rahul' },
    { id: 2, name: 'John' },
    { id: 3, name: 'David' },
    { id: 4, name: 'Lakkappa' },
    { id: 5, name: 'Kumar' },
  ];

  const filteredUser = users.filter((item) => {
    return item.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div>
      <h3>UserSearch Details</h3>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div>
        {filteredUser.length > 0 ? (
          <p>
            {filteredUser.map((item) => {
              return <div key={item.id}>{item.name}</div>;
            })}
          </p>
        ) : (
          <p>
            <b>No Data Found</b>
          </p>
        )}
      </div>
    </div>
  );
}

export default UserSearch;
