function UsersList() {
  const users = [
    { id: 1, name: 'Rahul', age: 28 },
    { id: 2, name: 'John', age: 30 },
    { id: 3, name: 'David', age: 25 },
  ];
  return (
    <div>
      <h3>UsersList</h3>
      {users.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <h3>{item.age}</h3>
        </div>
      ))}
    </div>
  );
}

export default UsersList;
