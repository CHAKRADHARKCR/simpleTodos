import './index.css'

import {Component} from 'react'

import TodoItem from '../TodoItem'

const initialTodosList = [
  {
    id: 1,
    title: 'Book the ticket for today evening',
  },
  {
    id: 2,
    title: 'Rent the movie for tomorrow movie night',
  },
  {
    id: 3,
    title: 'Confirm the slot for the yoga session tomorrow morning',
  },
  {
    id: 4,
    title: 'Drop the parcel at Bloomingdale',
  },
  {
    id: 5,
    title: 'Order fruits on Big Basket',
  },
  {
    id: 6,
    title: 'Fix the production issue',
  },
  {
    id: 7,
    title: 'Confirm my slot for Saturday Night',
  },
  {
    id: 8,
    title: 'Get essentials for Sunday car wash',
  },
]

class SimpleTodos extends Component {
  constructor(props) {
    super(props)
    this.state = {dl: props.tdl}
  }

  di = id => {
    const {dl} = this.state
    const df = dl.filter(d => d.id !== id)
    this.setState({
      dl: df,
    })
  }

  render() {
    const {dl} = this.state
    return (
      <div className="bgc">
        <div className="con">
          <h1 className="mh">Simple Todos</h1>
          <ul className="cont">
            {dl.map(d => (
              <TodoItem key={d.id} di={this.di} d={d} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

SimpleTodos.defaultProps = {
  tdl: initialTodosList,
}

export default SimpleTodos
