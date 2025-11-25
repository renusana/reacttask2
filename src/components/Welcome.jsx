// Task 1:
// What are props?
// Props (short for "properties") allow you to pass data from a parent 
// component to a child component. Props make components reusable and 
// dynamic.

// Why props are used?
// 1,To share data between components
// 2,Make components reusable
// 3,Maintain undirectional data flow

import React from "react";

function Welcome(props) {
   return <h2>Hello, {props.name}!</h2>;
}

export default Welcome;