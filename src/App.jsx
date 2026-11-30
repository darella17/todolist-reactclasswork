import react, { useState } from "react";
import ToDo from "./components/ToDo";
// import MyForm from "./components/MyForm";


const App = () => {
const toDOlist = [
  {id: 1, name: "Throw the trash"},
  {id: 2, name: "Start a side hustle"},
  {id: 3, name: "Take my prayer life more seriously"},
  {id: 4, name: "Master the PERN stack deeper"},
]


const [lists, setLists ] = useState(toDOlist)


// Delete Task 
const deleteTaskHandler = (taskId ) => {
  const filteredTaskList = lists.filter(
    (item) => item.id !== taskId,
  )
  setLists(filteredTaskList)
}

// add task 
const addTaskHandler = (taskObj) => {
  const newTaskList = [...lists, taskObj ]
  setLists(newTaskList)
}

// const fruitList = [
//   {id:1, name: "guava"},
//   {id:2, name: "pineapple"},
//   {id:3, name: "Banana"}
// ]

// const [fruits, setFruits] = useState(fruitList)


  return (
    <div>
      

      <ToDo 
      lists={lists}
      setLists={setLists}
      deleteTaskHandler={deleteTaskHandler}
      addTaskHandler={addTaskHandler}
      />
      {/* <MyForm
      fruits={fruits}
      setFruits={setFruits}
      /> */}
    </div>
  )
}

export default App
