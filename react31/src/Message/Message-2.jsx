//convert to class component

import React from "react";
class Message extends React.Component{
    constructor(props){
        console.log("First Constructor")
        super(props)
        this.State={"msg":"Hello"}
        updateHandler=()=>{
            console.log(" Exceutes After render method")
            console.log(Value)
            this.setState({msg:Value})

        }
        render=()=>{
            console.log(" Executes After Constrcuotr -Second render methods")
            return <div>
                <h3>Message Component</h3>
                
                <button onClick={this.updateHandler.bind(this,"GM")}></button>
                <button onClick={this.updateHandler.bind(this,"GA")}></button>
                <button onClick={this.updateHandler.bind(this,"GE")}></button>
                <button onClick={this.updateHandler.bind(this,"GN")}></button>
            </div>
        }
    }
}