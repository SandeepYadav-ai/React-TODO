import { use, useEffect } from "react";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export const Todo = ()=> {
    const [input, setInput] = useState("");
    const [task, setTask] = useState([]);
    const [dateTime, setDateTime] = useState("");

    const handleInput = (v)=> {
        setInput(v);
    };
    const handleForm = function(e){
        e.preventDefault();
        if(!input){
            setInput("");
            return;
        };
        if(task.includes(input)) return;
        setTask((prev)=> [...prev, input]);
        //setTask((prev)=> console.log(...prev, input));
        setInput("");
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
        
    const handleDelete = (value)=> {
        console.log(value);
        console.log(task);
        const updateTask = task.filter((currI)=> currI === value);
        setTask(updateTask);
        
    }

    return(
        <section className="">
            <header>
                <h1 className="text-3xl font-bold underline">Todo List</h1>
                <h2>{dateTime}</h2>
            </header>
            <section className="">
                <form onSubmit={handleForm}
                    className="flex flex-auto ">
                    <div>
                        <input className="min-w-0 flex-1 border border-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            type="text"
                            autoComplete="off"
                            value={input}
                            onChange={(e)=> handleInput(e.target.value)}
                            />
                    </div>
                        <div dir="rtl">
                        <button className="cursor-pointer bg-pink-300 transition hover:bg-ping-500 rounded-s-lg">Add Task</button>
                        </div>
                </form>
            </section>
            <section className="flex">
                <ul className="">
                    {
                        task.map((currI, index)=> {
                            return <li key={index}
                                    className=" flex items-center justify-between gap-15 rounded-full ">
                                <span>{currI}</span>
                                <button className="flex items-center justify-between">
                                    <FaCheckCircle className="cursor-pointer rounded-lg bg-green-500 text-white hover:bg-green-900"/>
                                </button>
                                <button className="flex items-center justify-between"
                                        onClick={()=>handleDelete(currI)}>
                                    <MdDeleteForever className="cursor-pointer rounded-lg bg-red-500 text-white hover:bg-red-900"/>
                                </button>
                            </li>
                        })
                    }
                </ul>
            </section>
        </section>
    );
}