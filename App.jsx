import React, { useEffect, useState } from "react";

function App() {
  const [greetings, setGreeting] = useState("");

  useEffect(() => {
    let hours = new Date().getHours().toString().padStart(2,"0")
    let minits= new Date().getMinutes().toString().padStart(2,"0")
    let secounds=new Date().getSeconds().toString().padStart(2,"0")
    if (hours<12){
      setGreeting(`good morning ${hours}:${minits}:${secounds}`)
    }
    else if (hours>=12 && hours<=15){
      setGreeting(`good afternoon ${hours}:${minits}:${secounds}`)
    }
    else if (hours>=17 && hours<=18){
      setGreeting(`good evevning ${hours}:${minits}:${secounds}`)
    }
    else{
      setGreeting(`good night`)
    }
  })


return (
<div>
  <div
  style={{
  height: "100px",
  width: "200px",
  backgroundColor: "black",
  marginTop: "5px",
  marginLeft: "400px",
  borderTopLeftRadius: "20px",
  borderBottomRightRadius: "20px",
 }}>{greetings}</div>
    </div>
  );
}

export default App;
