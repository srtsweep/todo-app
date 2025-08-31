import TodoItem from "./TodoItem";
import styles from "./TodoItems.module.css";
const TodoItems = ({ toDoItems, onDeleteClick }) => {
  return (
    <div className={styles.todoItemContainer}>
      {toDoItems.map((item) => (
        <TodoItem
          key={item.name}
          todoName={item.name}
          todoDate={item.dueDate}
          onDeleteClick={onDeleteClick}
        ></TodoItem>
      ))}
    </div>
  );
};

export default TodoItems;
