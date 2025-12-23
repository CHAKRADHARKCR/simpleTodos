import './index.css'

const TodoItem = props => {
  const {d, di} = props
  const {id, title} = d
  const deli = () => {
    di(id)
  }
  return (
    <li className="conta">
      <p className="mp">{title}</p>
      <button className="btn" onClick={deli} type="button">
        Delete
      </button>
    </li>
  )
}

export default TodoItem
