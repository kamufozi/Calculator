import { useState,useRef } from 'react'
import './App.css'

function App() {
  const [inputValue, setInputValue]= useState<number[]>([])

function handleSubmit(formData:FormData){
  const num1=formData.get("num1") 
  if(num1&&typeof(num1)==="string"){
    setInputValue(prevArr=>[...prevArr,Number(num1)])
  }
}
  function handleClear(){
    // event.preventDefault();
    setInputValue([])
  }
  function handleSigns(){
    setInputValue()
  }
  return (
    <>
      <form action={handleSubmit} value={inputValue} className='flex flex-col ml-4 mt-4 gap-3 justify-center items-center'>
        <input type="text"  name='num1' className='border-1 w-[80%]'/>
        <button className='px-3 py-1'>submit</button>
        <div>{inputValue}</div>
        <button className='border-[1px] bg-[#141413] text-white px-5 py-2 rounded-sm ' onClick={handleClear}>AC</button>
        <button className='border-[1px] bg-[#141413] text-white px-5 py-2 rounded-sm ' onClick={handleSigns}>+/-</button>
      </form>
    </>
  )
}

export default App
