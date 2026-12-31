import { use, useEffect } from "react";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";

const todoKey = "jsTodo";

export const Todo = ()=> {
    const [task, setTask] = useState(()=> {
        const rawTodo = localStorage.getItem(todoKey);
        if(!rawTodo) return [];
        return JSON.parse(rawTodo); //convet str to array
    });
    const [dateTime, setDateTime] = useState("");

    
    const handleForm = function(input){
        const {id, content, checked } = input;
        //to check if the input fieled inempty or not
        if(!content) return;
        //to check if the data is allready existing or not
        if(task.includes(input)) return;
        setTask((prev)=> [...prev, input]);
        //setTask((prev)=> console.log(...prev, input));
        //setInput("");
    };
    //console.log("hey");

    //date time
    useEffect(()=> {
        const inerval = setInterval(()=> {
        const now = new Date();
        const formatedDate = now.toLocaleDateString();
        const formatedTime = now.toLocaleTimeString();
        setDateTime(`${formatedDate}-${formatedTime}`)
    },1000);

    return ()=> clearInterval(inerval);
    }, [dateTime]);
    
    //delete todo data
    const handleDelete = (value)=> {
        console.log(value);
        console.log(task);
        const updateTask = task.filter((currI)=> currI.content !== value);
        setTask(updateTask);
    };

    //clear all todo data
    const handleClear = ()=> {
        setTask([]);
    };

    //todo handlechecked functionality
    const handleChecked = (tasks)=> {
        const updatedTask = task.map((currI)=> {
            if(currI.content === tasks){
                return {
                    ...currI, checked: !currI.checked
                }
            }else{
                return currI;
            }
        });
        setTask(updatedTask);
    }

    //add data to LocalStorage
    localStorage.setItem("jsTodo", JSON.stringify(task)); //convert array to str

    return(
        <section className="">
            <header>
                <h1 className="text-3xl font-bold underline">Todo List</h1>
                <h2>{dateTime}</h2>
            </header>
                <TodoForm onAddTodo={handleForm}/>
            <section className="flex">
                <ul className="">
                    {
                        task.map((currI, index)=> {
                            return (
                                <TodoList 
                                    key={currI.id}
                                    data={currI.content}
                                    checked={currI.checked}
                                    onHandleDeleteTodo={handleDelete}
                                    onHandleCheckedTodo={handleChecked}
                                    />
                            );
                        })
                    }
                </ul>
                <section className="flex items-center justify-between">
                    <button className="cursor-pointer bg-red-500 text-white hover:bg-red-900"
                        onClick={handleClear}>Clear</button>
                </section>
            </section>
        </section>
    );
}