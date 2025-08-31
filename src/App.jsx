import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import "./App.css";
import { useState } from "react";

function App() {
  // const initialToDoItems = [
  //   {
  //     name: "Buy Milk",
  //     dueDate: "4/10/2023",
  //   },
  //   {
  //     name: "Go to College",
  //     dueDate: "4/10/2023",
  //   },
  //   {
  //     name: "Like Video",
  //     dueDate: "right now",
  //   },
  // ];
  const [toDoItems, setToDoItems] = useState([]);

  const handleNewItem = (itemName, itemDueDate) => {
    // console.log(`New Item Added : ${itemName} Due Date : ${itemDueDate}`);
    const newToDoItems = [
      ...toDoItems,
      { name: itemName, dueDate: itemDueDate },
    ];
    setToDoItems(newToDoItems);
  };

  const handleDeleteItem = (todoItemName) => {
    // console.log(`Item Deleted : ${todoItemName}`);
    const newToDoItems = toDoItems.filter((item) => item.name !== todoItemName);
    setToDoItems(newToDoItems);
  };

  return (
    <center className="todo-container">
      <AppName></AppName>
      <AddTodo onNewItem={handleNewItem}></AddTodo>
      {toDoItems.length === 0 && <WelcomeMessage></WelcomeMessage>}
      <TodoItems
        toDoItems={toDoItems}
        onDeleteClick={handleDeleteItem}
      ></TodoItems>
    </center>
  );
}

export default App;
