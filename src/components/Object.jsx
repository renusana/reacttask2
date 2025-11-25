// Task 8:

function UserCard({ user }) {
  return (
    <div>
      <h2>Name: {user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}

export default UserCard;
