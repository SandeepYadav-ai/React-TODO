import { use } from "react";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export const Todo = ()=> {
    const [input, setInput] = useState("");
    const [task, setTask] = useState([]);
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
        setTask((prev)=> console.log(...prev, input));
        setInput("");
    };

    return(
        <section className="">
            <header>
                <h1 className="text-3xl font-bold underline">Todo List</h1>
            </header>
            <section className="">
                <form onSubmit={handleForm}>
                    <div>
                        <input className="invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20 ..."
                            type="text"
                            autoComplete="off"
                            value={input}
                            onChange={(e)=> handleInput(e.target.value)}
                            />
                    </div>
                    <button>Add Task</button>
                </form>
            </section>
            <section>
                <ul>
                    {
                        task.map((currI, index)=> {
                            return <li key={index}>
                                <span>{currI}</span>
                                <button>
                                    <FaCheckCircle />
                                </button>
                                <button>
                                    <MdDeleteForever />
                                </button>
                            </li>
                        })
                    }
                </ul>
            </section>
        </section>
    );
}