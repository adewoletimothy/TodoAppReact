// import React from 'react'
 // import {Link } from 'react-router-dom'
import style from './todoNavbar.module.css'
 
function TodoNavBar (){
  return (
    <div className={style.todoNav}>
        <h2>My Todo</h2>
    <button onClick={() => window.location.href = "/"}>Logout</button>
    </div>
  )
};
export default TodoNavBar