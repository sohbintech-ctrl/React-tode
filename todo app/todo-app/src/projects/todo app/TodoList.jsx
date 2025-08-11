import { MdCheck,MdDeleteForever} from "react-icons/md";

export const TodoList=({data,onHandleRemoveButton,onhandleStrikeTick})=>{
  return(
    <li className="todo-class">
    <span style={{textDecoration: data.completed?'line-through':'none'}}>{data.content}</span>
    <div className="react-icons">
    <button className="add-btn" onClick={()=>onhandleStrikeTick(data.id)}><MdCheck/></button>
    <button className="remove-btn" onClick={()=>onHandleRemoveButton(data.id)}><MdDeleteForever/></button>
    </div>
  </li>
  )
}