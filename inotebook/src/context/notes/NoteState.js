import { useState } from "react";
import NoteContext from "./noteContext";

const NoteState = (props) => {
    const notesInitial = [
      ]
      const [notes , setNotes] = useState(notesInitial)
      // Get All notes
      const getAllNote = async () =>{
        const responce = await fetch(`${process.env.REACT_APP_HOST}/api/notes/fetchallnotes`,{
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            // 'auth-token': localStorage.getItem('token')
            'auth-token': localStorage.getItem("token")
          },
        })
        const json = await responce.json();
        setNotes(json);       
        

      }
      //add a note 
      const addNote = async (title,description,tag) =>{
        // TODO: API Call to add a note
        const responce = await fetch(`${process.env.REACT_APP_HOST}/api/notes/addnotes`,{
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            // 'auth-token': localStorage.getItem('token')
            'auth-token': localStorage.getItem("token")
          },
          body: JSON.stringify({title,description,tag})
        })
        const note = await responce.json();
        setNotes(notes.concat(note))
      } 
      // delete a note 
      const deleteNote= async(id) =>{
        
          const responce = await fetch(`${process.env.REACT_APP_HOST}/api/notes/deletenote/${id}`,{
            method: 'DELETE',
            headers: {
              'Content-Type': 'application/json',
              // 'auth-token': localStorage.getItem('token')
              'auth-token': localStorage.getItem("token")
            },
          })
          const json = await responce.json();
          setNotes(json);  
       const newNote = notes.filter((note)=>{return note._id!==id})
       setNotes(newNote);
      
      }
      //edit a note
      const editNote = async (id,title,description,tag) =>{
        const responce = await fetch(`${process.env.REACT_APP_HOST}/api/notes/updatenote/${id}`,{
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            // 'auth-token': localStorage.getItem('token')
            'auth-token': localStorage.getItem("token")
          },
          body: JSON.stringify({title,description,tag})
        })
        const json = await responce.json();
        console.log(json)
        let newNote = JSON.parse(JSON.stringify(notes))
        for(let index = 0; index<newNote.length; index++){
          let note = newNote[index];
          if(note._id===id){
            note.title = title;
            note.description = description;
            note.tag = tag;
            break;
          }
        }
        setNotes(newNote);
      }
return (
<NoteContext.Provider value={{notes,editNote,deleteNote,addNote,getAllNote}}>
    {props.children}
</NoteContext.Provider>
)
}
export default NoteState;