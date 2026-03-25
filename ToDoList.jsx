import { useState } from "react"

function ToDoList(){
    const [tasks, setTask] = useState(["Eat Breakfast", "Take a shower", "Walk the dog"]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event){
        setNewTask(event.target.value);
    }
    function addTask(){
        setTask([...tasks, newTask]);
        setNewTask("");
    }
    function deleteTask(index){
        setTask(tasks.filter((_, i) => i !== index));
    }
    function moveTaskUp(index){
        if(index > 0){
            const move = [...tasks];
            [move[index], move[index - 1]] = [move[index - 1], move[index]];
            setTask(move);
        }
    }
    function moveTaskDown(index){
        if(index < tasks.length - 1){
            const move = [...tasks];
            [move[index], move[index + 1]] = [move[index + 1], move[index]];
            setTask(move);
        }
    }
    return(
        <div className="to-do">
            <h1>To-Do-List</h1>
            <input type="text" placeholder="Enter a task..." value={newTask} onChange={handleInputChange}></input>
            <button className="add-button" value={tasks} onClick={addTask}>Add</button>
                <ol className="list">{tasks.map((task, index)=>
                    <li key={index}> {task} 
                        <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                        <button className="move-button" onClick={() => moveTaskUp(index)}>Up</button>
                        <button className="move-button" onClick={() => moveTaskDown(index)}>Down</button>
                    </li>
                    )}
                    
                </ol>
        </div>

    )
}

export default ToDoList;