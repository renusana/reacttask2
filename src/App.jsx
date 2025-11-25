// Task 1:

// import React from "react";
// import Welcome from "./components/Welcome.jsx";

// function App() {
//   return (
//     <>
//       <Welcome name="Renuka" />
//       <Welcome name="Prasanna" />
//     </>
//   );
// }

// export default App;

// Task 2:

// import React from "react";
// import Message from "./components/Message.jsx";

// function App() {
//     return (
//         <>
//            <Message message="Welcome Message Props!" />
//            <Message message="Props make component dynamically." />
//         </>
//     );
// }

// export default App;

// Task 3:

// import React from "react";
// import Person from "./components/Person.jsx";

// function App() {
//     return (
//         <>
//           <Person name="Rosy" age={20} />
//           <Person name="Nancy" age={27} />
//         </>
//     );
// }

// export default App;

// Task 4:
 
// import React from "react";
// import Profile from "./components/Profile.jsx";

// function App() {
//   return (
//     <>
//       <Profile name="Harvey" city="Sydney" />
//       <Profile name="John" city="Berlin" />
//     </>
//   );
// }

// export default App;

// Task 5:

// import React from "react";
// import Status from "./components/Boolean.jsx";

// function App() {
//   return (
//     <div>
//       <Status isStudent={true} />
//       <Status isStudent={false} />
//     </div>
//   );
// }

// export default App;

// Task 6:

// import React from "react";
// import Welcome from "./components/Default.jsx";

// function App() {
//   return (
//     <div>
//       <Welcome name="Mithun" />
//       <Welcome />
//     </div>
//   );
// }

// export default App;

// Task 7:
 
// import React from "react";
// import HobbyList from "./components/ListRender.jsx";

// function App() {
//   const myHobbies = ["Reading", "Traveling", "Cooking"];

//   return (
//     <div>
//       <h2>My Hobbies:</h2>
//       <HobbyList hobbies={myHobbies} />
//     </div>
//   );
// }

// export default App;

// Task 8:

// import React from "react";
// import UserCard from "./components/Object.jsx";

// function App() {
//   const userInfo = {
//     name: "Karna",
//     email: "karna@example.com",
//     phone: "9876543210"
//   };

//   return (
//     <div>
//       <h2>User Information:</h2>
//       <UserCard user={userInfo} />
//     </div>
//   );
// }

// export default App;

// Task 9:
 
// import React from "react";
// import WelcomeMessage from "./components/ConditionalRendering.jsx";

// function App() {
//   return (
//     <div>
//       <WelcomeMessage name="Mark Twain" />
//       <WelcomeMessage />
//     </div>
//   );
// }

// export default App;

// Task 10:

// import React from "react";
// import ColorText from "./components/ColorText.jsx";

// function App() {
//   return (
//     <div>
//       <ColorText text="Hello React!" color="gold" />
//       <ColorText text="Welcome User!" color="blue" />
//       <ColorText text="Dynamic Styling" color="green" />
//     </div>
//   );
// }

// export default App;

// Task 11:

// import React from "react";
// import AlertButton from "./components/Button.jsx";

// function App() {
//   const showMessage = () => {
//     alert("Button Clicked!");
//   };

//   return (
//     <div>
//       <AlertButton onClick={showMessage} bgColor="purple" />
//     </div>
//   );
// }

// export default App;

// Task 12:

import React from "react";
import Card from "./components/Card.jsx";

function App() {
  return (
    <div style={{ display: "flex", gap: "10px" }}>
      <Card 
        title="React Learning" 
        description="React makes building UI smooth and fun." 
      />

      <Card 
        title="Props Concept" 
        description="Props help us pass data between components." 
      />

      <Card 
        title="Reusable Components" 
        description="Reuse UI elements to make your code clean." 
      />
    </div>
  );
}

export default App;

// Task 13:

// import React from "react";
// import Child from "./components/ChildCommunication.jsx";

// function App() {
//   const text1 = "Hello from Parent to Child 1!";
//   const text2 = "Hello from Parent to Child 2!";

//   return (
//     <div>
//       <h2>Parent Component</h2>

//       <Child message={text1} />
//       <Child message={text2} />
//     </div>
//   );
// }

// export default App;



