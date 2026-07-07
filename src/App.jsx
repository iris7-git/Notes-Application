import React, { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')
  const [body, setbody] = useState('')
  const [task, settask] = useState([])

  const SubmitHandler=(e)=>{
    e.preventDefault()
    console.log('Form Submitted');
    var copyTask=[...task]
    copyTask.push({title,body})
    settask(copyTask)
    settitle('')
    setbody('')
  }


  const delNote=(idx)=>{
    const del=[...task]
    del.splice(idx,1)
    settask(del)
  }

  return (
    <div className='bg-gray-950 h-full min-h-screen flex flex-col justify-center items-center gap-30'>
       <form onSubmit={(e)=>{
        SubmitHandler(e)
       }} 
       className=' flex flex-col items-center gap-5 h-2/3 w-full mt-40'>

        <input type="text" placeholder='Enter Heading' value={title}
        className='text-4xl h-20 w-2/3 text-cyan-400 border-2 mt-0.5 outline-none'
        onChange={(e)=>{
          settitle(e.target.value)
        }}/>

        <textarea placeholder='Enter Details' value={body}
        className='text-xl h-110 w-2/3 text-green-300 shrink-0 border-2 outline-none'
        onChange={(e)=>{
          setbody(e.target.value)
        }}
        ></textarea>
      
       <button className='text-white border-2 w-30 h-25 rounded-3xl text-2xl active:scale-95 hover:cursor-pointer'>SAVE</button>
       </form>

        <h1 className='text-white text-5xl'>Recent Notes</h1>

       <div className=' flex flex-wrap flex-row justify-evenly gap-7'>
        {task.map(function(elem,idx){

          return <div key={idx} className='relative border-amber-600 border-4 h-150 w-150 rounded-3xl p-4'>
            <h1 className='text-white border-2 text-center h-9 w-8 px-0.5 rounded-full font-light text-2xl absolute top-5 right-2 hover:cursor-pointer hover:text-red-500'
            onClick={()=>{
              delNote(idx)
            }}
            >X</h1>
            
            <h1 className='text-amber-300 text-2xl'>{idx+1}. {elem.title}</h1>
            
            <p className='text-white text-lg mt-5'>{elem.body}</p>
          </div>
        })}
       </div>
       
    </div>
  )
}

export default App