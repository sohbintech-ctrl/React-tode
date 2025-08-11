export const DarkMode=({isDark,handleDarkMode})=>{
   return(
<button onClick={handleDarkMode} className="todo-clear">{isDark ?"enable light mode": "enable dark mode"}</button>
   )
}