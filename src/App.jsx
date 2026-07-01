import { useState } from "react"

// import './App.css' 
function HelloSir({name}){
  return <h1> Hello, Sir! {name} is here</h1>
}

function Greeting({name}){
return <h2>hello {name} good morning</h2>
}



function App() {
  const [showName,setShowName]  = useState(false)
  function toggleName(){
  if(showName){
    setShowName(false)
  }else{  
    setShowName(true)
  }
}
  
   return (
    <>
    <h1>hello bro</h1>
    <HelloSir name={"ritik"}/>
    <HelloSir name={"john"}/>
    <button onClick={()=>toggleName()}>toggleName</button>
   {showName &&<Greeting name={"murli"}/>}
    </>
  )
}

export default App
