import React from 'react'
import { useState } from 'react'

const App = () => {

const [title, setTitle] = useState('')
const [details, setDetails] = useState('')

const [task, setTask] = useState([])

  const submithandler =(e) => {
    e.preventDefault()

    const copytask = [...task];

    copytask.push({title,details})

    setTask(copytask)
  
   setTitle('')
  setDetails('')

  }


  const deletenote = (idx) =>{
   const copytask = [...task];
   copytask.splice(idx, 1)
   setTask(copytask)
    }


   return (
    <div className='h-screen lg:flex bg-black text-white'>

      <form onSubmit={(e)=>
      submithandler(e)} className='flex gap-4 lg:w-1/2 items-start p-10'> 

      <div className='flex w-1/2 gap-4 items-start flex-col'> 
      <h1 className='text-4xl font-extrabold'>Add Notes</h1>

        <input  className='px-5 w-full font-medium py-3 border-2 rounded' 
        type="text" placeholder='enter task'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value);
        }}/>  

        <textarea className='px-5 w-full h-40 py-6 font-medium items-start flex-row border-2 rounded shadow-2xs' 
        type="text" placeholder='enter notes' 
        value={details}
        onChange={(e)=>{
         setDetails(e.target.value);
        }}/>

      <button className='bg-white w-full font-medium text-black px-4 py-2 rounded-4xl active:bg-amber-400'>Add Notes</button>
      <img className="h-30 w-30 rounded-2xl" src="https://i.pinimg.com/originals/88/ec/b2/88ecb200366538db336167e4ea4ebb6f.gif" alt="" />
      </div>
     </form>

     

     <div className='p-10 lg:w-1/2 lg:border-l-2 gap-5 bg-green-400'>
     <h1 className='text-4xl font-extrabold'> Your Notes</h1>
      <div className='flex flex-wrap items-start gap-4 mt-5 overflow-auto h-full'>
        {task.map(function (elem,idx) {

          return <div key={idx} className='flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4
          bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")]'>
            <div>
            <h3 className='text-black text-lg overflow-auto'>{elem.title}</h3>
            <p className='mt-2 leading-tight text-gray-500 text-sm overflow-auto'>{elem.details}</p>
            </div>
            <button onClick={()=>{
              deletenote(idx)
            }}
            className='w-full cursor-pointer active:scale-95 text-white bg-red-600 py-1 text-sm rounded font-bold'>Delete</button>
          </div>
          
        })}
          
      </div>
     </div>
    </div>
  )
}

export default App
