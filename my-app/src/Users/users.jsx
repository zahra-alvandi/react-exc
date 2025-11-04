import { div } from "framer-motion/client";
import './Users.css'
import { Component } from "lucide-react";
import React from "react";

export default class Users extends Component {
    render() {
        return(
            <div>
                <h1>name: {this.props.name} | age: {this.props.age}</h1>
            </div>
        )
    }
}