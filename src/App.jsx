import React, { useState } from 'react'

const App = () => {
   const [titel, settitel] = useState("")
   const [text, settext] = useState("")
   const [task, settask] = useState([])
   const sum=(e)=>{
    e.preventDefault()
    const copy=[...task];
    copy.push({titel,text})
    settask(copy)

    settitel('')
    settext('')
   }

   const d=(e)=>{
   const copy=[...task];
   copy.splice(e,1);
   settask(copy);
   }
  return (
   
    <div className='h-screen w-full max-sm:h-screen overflow-auto md:flex bg-black text-white'>


      <form className='flex w-1/2 flex-col gap-3 p-15 max-sm:w-full max-sm:p-7   '
      onSubmit={(e)=>{
          sum(e)
      }} >
       
          <input 
          className='text-white border border-white py-3 px-2 rounded font-medium   '
          value={titel}
          onChange={(e)=>{
            settitel(e.target.value)
          }}
          type="text" placeholder='enter titel' />


          <textarea 
          className='border border-white h-52 p-3 font-medium resize-none rounded '
            value={text}
          onChange={(e)=>{
            settext(e.target.value)
          }}
           name="" placeholder='enter details...' id=""></textarea>


          <button className='border p-3 rounded cursor-pointer active:bg-black active:text-white bg-white text-black     '
           >Add Note</button>
        
      </form>

         <div className='w-1/2 max-sm:w-full max-sm:pt-0 flex pt-15 flex-col gap-6 max-sm:gap-0'>
        <p className='text-2xl font-bold ml-15 max-sm:ml-7 '>Recent Notes</p>

      <div className='flex flex-wrap  max-sm:p-7 gap-5 max-sm:gap-3 max-sm:justify-center pl-16 overflow-auto  '>
        {
          task.map((e,i)=>{
            return <div key={i} className='max-sm:h-55 max-sm:w-38 h-70 w-50 rounded text-black bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] pt-5.5 bg-cover flex flex-col gap-1'>
   <h1 className='w-full text-center font-bold text-2xl ' >{e.titel}</h1>
<p className='w-full p-2 text-gray-900 '>{e.text}</p>
<div className='w-full mt-auto flex justify-center pb-3'>
  <button className='h-8 text-white cursor-pointer active:scale-90 w-35 max-sm:h-6 max-sm:w-20 bg-red-500 rounded '
   onClick={()=>{
    d(i);
   }}
  > 
  Delete
</button>
</div>

</div>
          })
        }

      </div>

      </div>


    </div>
  )
}

export default App
