import React, { useEffect, useRef, useState } from "react";
import todo_icon from "../assets/todo_icon.png";
import TodoItems from "./TodoItems";

const Todo = () => {
  const inputRef = useRef();

  const [todoItem, setTodoItem] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : [],
  );

  const addItem = () => {
    const newItem = inputRef.current.value.trim();

    if (newItem === "") {
      return null;
    }

    const newTodo = {
      id: Date.now(),
      text: newItem,
      isComplete: false,
    };

    setTodoItem((prev) => [...prev, newTodo]);
    inputRef.current.value = "";
  };

  const deleteItem = (id) => {
    setTodoItem((prevTodo) => {
      return prevTodo.filter((todo) => todo.id !== id);
    });
  };

  const toggle = (id) => {
    setTodoItem((prevTodo) => {
      return prevTodo.map((item) => {
        if (item.id === id) {
          return { ...item, isComplete: !item.isComplete };
        }
        return item;
      });
    });
  };

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoItem));
  }, [todoItem]);

  return (
    <div className="bg-white place-self-center w-11/12  max-w-3xl flex flex-col px-25 py-10 min-h-137.5 rounded-xl scroll-auto ">
      {/* ----------------- title ----------------------------  */}

      <div className="flex items-center mt-7 gap-2">
        <img className="w-8" src={todo_icon} alt="" />
        <h1 className="text-3xl font-semibold">To-Do List</h1>
      </div>

      {/* ----------------- input box ----------------------------  */}

      <div className="flex items-center my-9 bg-gray-200 rounded-full">
        <input
          className="bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600 "
          ref={inputRef}
          type="text"
          placeholder="Add Your Task"
        />
        <button
          className="border-none rounded-full bg-orange-600 w-32 h-14 text-white 
        text-lg font-medium cursor-pointer "
          onClick={addItem}
        >
          Add +
        </button>
      </div>

      {/* ----------------- items ----------------------------  */}

      <div></div>
      {todoItem.map((item, index) => {
        return (
          <TodoItems
            key={index}
            text={item.text}
            id={item.id}
            isComplete={item.isComplete}
            deleteItem={deleteItem}
            toggle={toggle}
          />
        );
      })}
    </div>
  );
};

export default Todo;
