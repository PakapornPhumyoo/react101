import { useState } from "react";

export default function HeaderTxt( {title,txtsize,status}: {title: string,txtsize : string,status:boolean} ){

//const [count, setCount] = useState(50)
//const title = "Computer Science";
//const status = false; // true = เขียว, false = แดง
 
      return(
    <>
        <h1 style={{ fontSize: `${txtsize}px` }} className={status ? "green-txt" : "red-txt"}>{title}</h1>
    </>
  );
}