import { useState } from "react";

export const TodoForm = ({onAddTodo})=> {
    const [input, setInput] = useState({ id: "", content: "", checked: false });

    const handleInput = (value)=> {
        setInput({id:value, content:value, checked:false});
    };

    const handleForm = function(e){
        e.preventDefault();
        onAddTodo(input);
        setInput({ id: "", content: "", checked: false});
        };
        
    return(
            <section className="">
                <form onSubmit={handleForm}
                    className="flex flex-auto ">
                    <div>
                        <input className="min-w-0 flex-1 border border-gray-400 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            type="text"
                            autoComplete="off"
                            value={input.content}
                            onChange={(e)=> handleInput(e.target.value)}
                            />
                    </div>
                        <div dir="rtl">
                        <button className="cursor-pointer bg-pink-300 transition hover:bg-ping-500 rounded-s-lg">Add Task</button>
                        </div>
                </form>
            </section>
    );
};
