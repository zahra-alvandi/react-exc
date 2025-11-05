import React, {Component} from "react";
import Student from "../App";
import { div } from "framer-motion/client";

class StudentList extends Component {
    render() {
        const students = [
            {id: 1, name: "zahra", age: 22},
            {id: 2, name: "ali", age: 23},
            {id: 3, name: "niloofar", age: 20}
        ]
        return(
            <div>
                <h2>Students</h2>
                {students.map((student) => (
                    <Student key={student.id} student={student}></Student>
                ))}
            </div>
        )
    }
}

export default StudentList