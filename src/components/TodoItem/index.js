// Write your code here
import './index.css'

const TodoItem = props => {
  const {todoList, deleteTodo} = props
  const {title, id} = todoList
  const onDelete = () => {
    deleteTodo(id)
  }

  return (
    <li className="todo-item">
      <p className="todo">{title}</p>
      <button type="button" onClick={onDelete} className="del-button">
        Delete
      </button>
    </li>
  )
}

export default TodoItem
