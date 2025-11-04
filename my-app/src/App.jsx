// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// // import { Component, User } from 'lucide-react'
// import { div } from 'framer-motion/client'
// import Users from './Users/users'

// class App extends Component {

//   state = {
//     users: [
//       {id:1 , name: "Amin", age: 22},
//       {id:2 , name: "Amir", age: 11},
//       {id:3 , name: "Ali", age: 24},
//       {id:4 , name: "Babak", age: 26},
//     ]
//   }

//   render() {
//     return(
//       <div>
//         {this.state.users.map((user) =>
//           <Users>{...user}</Users>
//         )}
//       </div>
//     )
//   }
// }


// export default App

import { div, li } from "framer-motion/m";
import React, { Component} from "react";

class NameList extends Component {
  render() {
    const names = ["ali", "sara", "zahra", "reza"];

    return(
      <div>
        <h2>name list</h2>
        <ul>
          {names.map((name, index) => (
            <li key={index}>{name}</li>
          ))}
        </ul>
      </div>
    )
  }
}

export default NameList