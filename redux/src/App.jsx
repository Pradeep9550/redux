import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment ,reset, incrementByAmount} from './features/counter/counterSlice'

function App() {

  const [amount, setAmount] = useState(0)

  const count  = useSelector((state)=>state.counter.value)
  const dispatch = useDispatch()
  const handleIncrementClick = ()=>{
    dispatch(increment());
  }

  const handleDecrementClick = () =>{
    dispatch(decrement());
  }
  const handleReserClick = ()=>{
      dispatch(reset());
  }

  const handleIncrementAmountClick = ()=>{
    dispatch(incrementByAmount(amount))
  }
  return (
    <div className='min-h-screen flex justify-center items-center flex-col'>
      <button onClick={handleIncrementClick} className='border border-black px-5 py-2 rounded bg-green-600 font-bold'> + </button>
      <p className='m-3'>Count: {count}</p>
      <button onClick={handleDecrementClick} className='border border-black px-5 py-2 rounded bg-red-600 font-bold mb-2'> - </button>
      
      <input type="number" className='border p-1 rounded m-3'  placeholder='Enter number' value={amount} onChange={(e) => setAmount(e.target.value)}/>

      <button onClick={handleIncrementAmountClick} className='border border-black px-5 py-2 rounded  font-bold'> IncrementBYEMount </button>
      <button onClick={handleReserClick} className='border border-black px-5 py-2 rounded  font-bold m-2'> Reset </button>
    </div>
  )
}

export default App
