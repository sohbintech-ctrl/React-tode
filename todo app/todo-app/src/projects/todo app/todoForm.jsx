import { useState } from "react";
export const TodoForm=({onAddTodo})=>{
  const[inputValue,SetInputValue]=useState({});
     
  const handleInputChange=(value)=>{
    SetInputValue({id:value, content:value, checked:false});
  }; 

  const handleFormSubmit=(event)=>{
    event.preventDefault();
    onAddTodo(inputValue);
    SetInputValue({id:"", content:"", checked:false}); 
  };
    return(
       <section> 
              <form onSubmit={handleFormSubmit}>
              <div>
                  <input type="text" className="form input" autoComplete="off" value={inputValue.content}
                  onChange={(event)=>handleInputChange(event.target.value)}/>
            </div>
            <div>  
              <button className="todo-btn" type="submit">Add task</button>
            </div>
            </form>
          </section>  
    );
};