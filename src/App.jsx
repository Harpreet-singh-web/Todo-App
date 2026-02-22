import React, { useState } from 'react'
import { Trash } from 'lucide-react';
import { useEffect } from "react";

const App = () => {
 const [input, setInput] = useState('')
const [textarea, setTextarea] = useState('')
const [note, setNote] = useState(() => {
  return JSON.parse(localStorage.getItem("notes")) || [];
});


  const formhandle =(e)=>{
e.preventDefault();
setInput('')
setTextarea('')
const copyNote=[...note]
copyNote.push({input , textarea})
setNote(copyNote)
 }
 
  const deleteNote = (idx) => {
  const copyNote = [...note];
  copyNote.splice(idx, 1);
  setNote(copyNote);
};



useEffect(() => {
  localStorage.setItem("notes", JSON.stringify(note));
}, [note]);

  return (
    <div className='main'>
      <div className='form'>
      <form onSubmit={formhandle} >
        <input type="text" value={input} onChange={(e)=>{setInput(e.target.value);
        }} placeholder='ENTER TITLE...'/>
         <textarea value={textarea} onChange={(e)=>{setTextarea(e.target.value);
        }} placeholder='ENTER DETAILS...' ></textarea>
         <button type="submit">ADD NOTE</button>
      </form>
      </div>

      <div className="notes">
        <h1>YOUR NOTES</h1>
        <div className="cards">
        {note.map(function(e, idx){
return <div key={idx} className="card">
  <h2 onClick={()=>
    deleteNote(idx)
  } ><Trash /></h2>
  <h3>{e.input} </h3>
  <p>{e.textarea} </p>
</div>
        })}
         
        </div>
      </div>

    </div>
  )
}

export default App