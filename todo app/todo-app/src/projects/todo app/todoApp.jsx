import {useState } from "react";
import { TodoDate } from "./todoDate";
import {TodoForm} from "./todoForm";
import {TodoList} from "./TodoList";
import {DarkMode} from "./DarkMode";
import { getLocalStorageTodo,SetLocalStorageTodo } from "./TodoLocalStorage";


export const Todo=()=>{ 
  const[task,SetTask]=useState(()=>getLocalStorageTodo());  
  const handleFormSubmit=(InputValue)=>{
    const {id,content,checked}=InputValue;
    if(!content)return;
    const ifTodoContentMatched=task.find(
      (curTask)=>curTask.content==content
    );
    if(ifTodoContentMatched) return;
    SetTask((prevTask) => [...prevTask,{id,content,checked}]);   
  }; 

  //todo add local storage
  SetLocalStorageTodo(task);
  //Remove task
  const handleRemoveButton = (val) => {
    const updateTask = task.filter((curTask) => curTask.content !== val);
    SetTask(updateTask);
  };
  const handleClearButton=()=>{
    SetTask([]);
  }
  const handleStrikeTick = (value) => {
    SetTask(prevTask =>
      prevTask.map(curtask =>
       curtask.content === value ? { ...curtask, completed: !curtask.completed } : curtask
    )
);
};
const[isDark,setIsDark]=useState(false);
const handleDarkMode=()=>{
  setIsDark(!isDark);
}


    return( 
     <section className={`todo-container ${isDark ? "dark" : ""}`}>
        <header>
      <h1 className="heading">Todo list</h1>
      <TodoDate/>
      </header>
    <TodoForm onAddTodo={handleFormSubmit}/>
   
    <section>
      <ul>
        {
          task.map((curTask)=>{
            return <TodoList key={curTask.id} data={curTask} onHandleRemoveButton={handleRemoveButton} onhandleStrikeTick={handleStrikeTick}/>;       
          })
        }
      </ul>
    </section>

    <section className="gap-between">
      <button onClick={handleClearButton} className="todo-clear">Clear All</button>
      <DarkMode isDark={isDark} handleDarkMode={handleDarkMode}/> 
    </section>
    </section>
    );
};
