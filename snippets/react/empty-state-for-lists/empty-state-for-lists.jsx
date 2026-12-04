export default function UserList({ users }) {
  if (!users || users.length === 0) {
    return <div className="empty-state">No users found.</div>;
  }

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
