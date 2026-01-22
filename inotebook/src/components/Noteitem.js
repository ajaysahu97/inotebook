import React, { useContext } from 'react'
import noteContext from '../context/notes/noteContext';

const Noteitem = (props) => {
  const context = useContext(noteContext);
  const {deleteNote} = context;
  const {date,tag,description,title,user,_id} = props.note
  return (
    <div className='col-md-3'>
      <div className="card my-3" >
  <div className="card-body">
    <h5 className="card-title">{title}</h5>
    <p>{tag}</p>
    <p>{date}</p>
    <p className="card-text">{description}</p>
    <i className="fa-solid fa-trash " onClick={()=>{deleteNote(_id);  props.showAlert("Note Deleted Successfully","success")}}></i>
    <i className="fa-solid fa-pen-to-square mx-2" onClick={()=>{props.updateNote(props.note)}}></i>
  </div>
</div>
    </div>
  )
}

export default Noteitem
