import React , { useState } from 'react'
import { useNavigate } from 'react-router-dom';
const Home = () => {
  let navigate=useNavigate();
  let[input,setInput]=useState("");
  function handleJoin(){
    if(input.trim()===""){
      alert("please enter the room id");
      return;
    }
       navigate(`/room/${input}`);
  }
  return (
    <div id="home">
      <h1>Video confrencing call</h1>
      <input type="text" placeholder='Enter the room id' value={input} onChange={(e)=>setInput(e.target.value)}/>
      <button onClick={handleJoin}>Join Now</button>
    </div>
  )
}

export default Home
