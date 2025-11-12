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

// import { div, li } from "framer-motion/m";
// import React, { Component} from "react";

// class NameList extends Component {
//   render() {
//     const names = ["ali", "sara", "zahra", "reza"];

//     return(
//       <div>
//         <h2>name list</h2>
//         <ul>
//           {names.map((name, index) => (
//             <li key={index}>{name}</li>
//           ))}
//         </ul>
//       </div>
//     )
//   }
// }

// export default NameList

// import React, { Component} from "react";

// export default class StudentList extends Component {
//   render() {
//     const students = [
//       {id: 1, name: "Zahra", age: 22},
//       {id: 2, name: "Ali", age: 23},
//       {id: 3, name: "Niloofar", age: 20},
//     ]
//     return(
//       <div>
//         <h2>Students List</h2>
//         <ul>
//           {students.map((student) => (
//             <li key={student.id}>
//               {student.name} - {student.age}
//             </li>
//           ))}
//         </ul>
//       </div>
//     )
//   }
// }

// import { div } from "framer-motion/client";
// import React, { Component} from "react";

// class Student extends Component {
//   render() {
//     const {name, age} = this.props.students;
//     return(
//       <div>
//           <h4>{name}</h4>
//           <p>Age: {age}</p>
//       </div>
//     )
//   }
// }

// export default Student

// import React, {Component} from "react";

// class FilteredList extends Component {
//   render() {
//     const students = [
//       {id: 1, name: "zahra", age: 22},
//       {id: 2, name: "ali", age: 23},
//       {id: 3, name: "niloofar", age: 20},
//     ]

//     return(
//       <div>
//         <h2>Students List (those who are over 20)</h2>
//         <ul>
//           {students.filter((student) => student.age > 20).map((student) => (
//             <li key={student.if}>{student.name}</li>
//           ))}
//         </ul>
//       </div>
//     )
//   }
// }

// export default FilteredList

// import { div } from "framer-motion/client";
// import React, {Component} from "react";

// class DynamicList extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {
//       items: ["zahra", "ali", "niloofar"],
//       newItem: ""
//     }
//   };

//   handleChange = (event) => {
//     this.setState({newItem: event.target.value})
//   }

//   addItem = () => {
//     if(this.state.newItem.trim() === "") return;

//     this.setState((prevState) => (
//       {
//         items: [...prevState.items, prevState.newItem],
//         newItem: ""
//       }
//     ))
//   }

//   render() {
//     return(
//       <div>
//         <h2>Dynamic Name List</h2>
//         <ul>
//           {this.state.items.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>
//         <input type="text" value={this.state.newItem} onChange={this.handleChange} placeholder="Add new name..." />
//         <button onClick={this.addItem}>Add</button>
//       </div>
//     )
//   }
// }

// export default DynamicList

// import React, { Component} from "react";

// class NameForm extends Component {
//   constructor(props) {
//     super(props);
//     this.state = {value: ''};

//     this.handleChange = this.handleChange.bind(this);
//     this.handleSubmit = this.handleSubmit.bind(this);
//   }

//   handleChange(event) {
//     this.setState({value: event.target.value});
//   }

//   handleSubmit(event) {
//     alert("A name was submited: " + this.state.value);
//     event.preventDefault();
//   }

//   render() {
//     return(
//       <form onSubmit={this.handleSubmit}>
//         <label >
//           Name:
//           <input type="text" value={this.state.value} onChange={this.handleChange} />
//         </label>
//         <input type="submit" value="Submit" />
//       </form>
//     )
//   }
// }

// export default NameForm

import React, { Component} from "react";

export default class App extends Component {
  constructor(props) {
    super(props) 

    this.state = {
      username: '',
      textareaValue: ''
    }
    this.textareaHandler = this.textareaHandler.bind(this)
  }

  usernameHandler(event) {
    console.log(event);
    this.setState({
      username: event.target.value
  })
    
  }

  textareaHandler(event) {
    console.log(event);
    this.setState(
      {
        textareaValue: event.nativeEvent.target.value
      }
    )
  }

  render() {
    return(
      <div>
        <div>
          <h3>{this.state.username}</h3>
          <input type="text" value={this.state.username} onChange={(event)=> this.usernameHandler(event)} />
        </div>
        <div>
          <textarea value={this.state.textareaValue} onChange={this.textareaHandler}></textarea>
        </div>
      </div>
    )
  }
}