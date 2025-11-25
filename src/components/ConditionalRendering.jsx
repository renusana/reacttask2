// Task 9:

function WelcomeMessage({ name }) {
    return <h2>Welcome, {name ? name : "Guest"}!</h2>;
}

export default WelcomeMessage;