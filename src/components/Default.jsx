// Task 6:

function Welcome({ name }) {
    return <h2>Welcome, {name}!</h2>;
}

Welcome.defaultProps = {
    name: "Guest"
};

export default Welcome;