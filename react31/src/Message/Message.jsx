import { render } from "@testing-library/react";
import React ,{Fragment,useState} from "react";
const Message=()=>{
    let [msg]=useState("Hello");
    // let[msg setMsg]=useState("Hello");
    // let gmHandler=()=>{
    //     setMsg("Good Morning");
    // }
    // let gaHandler=()=>{
    //     setMsg("Good Afternoon");
    // }

    // let geHandler=()=>{
    //     setMsg("Good Evening");
    // }

    // let gnHandler=()=>{
    //     setMsg("Good Night");
    // }

     let updateHandler=()=>{
        setMsg("Value")
     }

    return <Fragment>
        <h3>Message Component</h3>
        <h3>Message Value:{msg}</h3>
        <button onClick={updateHandler.bind(null,"GM")}>GM</button>
        <button onClick={updateHandler.bind(null,"GA")}>GA</button>
        <button onClick={updateHandler.bind(null,"GE")}>GE</button>
        <button onClick={updateHandler.bind(null,"GN")}>GN</button>
        

    </Fragment>

}
export default Message;
  
