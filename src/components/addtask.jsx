import React from 'react';
import './addtask.css';

function AddTask(){
    return(
        <div>
            <h1 className='heading'>Task Manager</h1>
            <input type="text" id="tasks" className='task-input'/>
            <button className='add-button'>Submit</button>
        </div>
    );
}

export default AddTask;