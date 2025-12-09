import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer';
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setShowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])
  

  const handelAdd = () => {
    setTodos([...todos, {id: uuidv4(), todo, isCompleted: false}])
    setTodo("")
    saveToLS()
  }

  const handelChange = (e) => {
    setTodo(e.target.value)
  }

  const handelEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)

    let newTodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newTodos)
    saveToLS()
  }

  const handelDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id !== id;
    });
    setTodos(newTodos)
    saveToLS()
  }

  const handelCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }
  
  const toggleFinished = (e) => {
    setShowFinished(!showFinished)
    
  }
  

  return (
    <>
      <Navbar/>

      <div className="md:container md:mx-auto mx-3 my-20 rounded-xl p-5 bg-teal-100 min-h-[80vh] md:w-[64%]">
        <h1 className='font-extrabold text-2xl text-center font-serif'>iTask - Manage your todos at one place.</h1>
        <div className="addTodo my-5">
          <h2 className='text-xl font-bold mb-2'>Add a Todo</h2>
          <div className="flex flex-col gap-2 md:flex-row">
            <input type="text" onChange={handelChange} value={todo} className='w-full md:w-[90%] border-2 border-emerald-500 rounded-full px-4 py-1 md:mx-2 mx-1' />
            <button onClick={handelAdd} disabled={todo.length<=3} className='bg-teal-700 hover:bg-teal-800 text-white cursor-pointer px-2 py-1 md:mx-2 mx-1 w-full md:w-[80px] font-semibold rounded-lg  disabled:bg-teal-700'>Save</button>
          </div>
        </div>

        <input id="show"  onChange={toggleFinished} type="checkbox" checked={showFinished} />
        <label htmlFor="show" className='mx-2'>Show Finished</label>
        <div className="h-[1px] bg-teal-700 w-[90%] mx-auto my-2"></div>

        <h2 className='text-xl font-bold mt-2'>Your Todos</h2>

        <div className="todos mx-1 md:mx-4">
          {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item=>{
            return (showFinished || !item.isCompleted) && <div key={item.id} className="todo flex md:w-[85%] w-full my-3 justify-between items-center">
              <div className='flex gap-5'> 
                <input onChange={handelCheckbox} type="checkbox" checked={item.isCompleted} name={item.id} id="" />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>

              <div className="flex h-full md:mx-4">
                <button onClick={(e) => {handelEdit(e, item.id)}} className='bg-teal-800 hover:bg-teal-900 text-white cursor-pointer px-3 py-2 font-semibold rounded-md mx-1'><FaEdit /></button>
                <button onClick={(e) => {handelDelete(e, item.id)}} className='bg-teal-800 hover:bg-teal-900 text-white cursor-pointer px-2 py-1 font-semibold rounded-md mx-1'><MdDelete /></button>
              </div>
            </div>
          })}
        </div>
      </div>

      <Footer/>
    </>
  )
}

export default App
