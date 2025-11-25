// Task 5:

function Status({ isStudent }) {
  return (
    <h2>{isStudent ? "Student" : "Not a Student"}</h2>
  );
}

export default Status;
