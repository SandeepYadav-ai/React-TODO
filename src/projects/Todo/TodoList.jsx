import { FaCheckCircle } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

export const TodoList = ({
  data,
  checked,
  onHandleDeleteTodo,
  onHandleCheckedTodo,
}) => {
  return (
    <li className="flex items-center justify-between">
      <span className={checked ? "line-through" : "none"}>{data}</span>
      <button className="flex items-center justify-between"
        onClick={() => onHandleCheckedTodo(data)}>
            <FaCheckCircle className="cursor-pointer rounded-lg bg-green-500 text-white hover:bg-green-900"/>
        </button>
        <button className="flex items-center justify-between"
                onClick={()=> onHandleDeleteTodo(data)}>
            <MdDeleteForever className="cursor-pointer rounded-lg bg-red-500 text-white hover:bg-red-900"/>
        </button>
    </li>
  );
};