import { useState } from "react"

// import './App.css' 
function HelloSir({name}){
  return <h1> Hello, Sir! {name} is here</h1>
}

function Greeting({name}){
return <h2>hello {name} good morning</h2>
}



function App() {
  const [name,setName] = useState("") 
  const [showName,setShowName]  = useState(false)
  function toggleName(){
  // if(showName){
  //   setShowName(false)
  // }else{  
  //   setShowName(true)
  // it is using if else statement but we can also use ! operator to toggle the value of showName
  setShowName(!showName)
  }
  function handleInput(e){
    const values = e.target.value; 
    // console.log(values)
    setName(values)
  }

  
   return (
    <>
    <h1>hello bro</h1>
    <HelloSir name={"ritik"}/>
    <HelloSir name={"john"}/>
    <button onClick={()=>toggleName()}>toggleName</button>
   {showName &&<Greeting name={"murli"}/>}

   {/* input field */}
   <input type ="text" placeholder = "enter name" onChange={handleInput}/>
   {name}
    </>
  )
}

export default App
