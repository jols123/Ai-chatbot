import React, { useState } from 'react'
import axios from 'axios';
import { HashLoader } from 'react-spinners';

const Chatbot = () => {

  const [inputData,setinputData] = useState("")
  const[qns,setQns]=useState("Hi")
  const[ans,setAns]=useState("Hello,how can i help you")
  const[loading,setLoading]=useState(false)
  const[qnsClass,setQnsClass]=useState("show-qns")

  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key="
  const API_KEY = "AIzaSyDfwlHPvAZTFSk2VOCF5C-vyzWNQADa2So"
  const sendingData = {
    "contents": [{
        "parts": [{
            "text": "Hi"
          }]
      }]
  }


const getData =()=>{
  setQnsClass("hide-qns")
  setLoading(true)
  setAns("")
  setQns("")  
  const data = axios.post(`${url}+${API_KEY}`,sendingData)
  .then((res)=>{
    //console.log("RES",res.data.candidates[0].content.parts[0].text);
    setAns(res.data.candidates[0].content.parts[0].text)
    setQns(sendingData.contents[0].parts[0].text)
  setLoading(false)
    
  }).catch((err)=>{
    console.log(err); 
    setLoading(false)

  })
}

  const handleInput=(event)=>{

    const inputValue = event.target.value;
    sendingData.contents[0].parts[0].text=inputValue
    console.log(sendingData)
    

  }
  return (
    <div className='container'>
      <div className='data-container'>
        <p className={qnsClass}>{qns}</p>
        <p className='ans'>{ans}</p>
        <div className='loader'>
          <HashLoader loading={true}></HashLoader>
        </div>        
      </div>

      <div className='input-container'>
        <input type='text' placeholder='Ask your AI Friend' onChange={handleInput}/>
        <button onClick={getData}>Submit</button>
      </div>
    </div>
  )
}

export default Chatbot
