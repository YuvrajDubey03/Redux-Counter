import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment ,incrementByAmount} from './redux/Features/CounterSLice';

const App = () => {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
  const [num, setNum] = useState(5);
  return (
  <div className='parent'>
   
    <div className="box">
       <h1 className='heading'>Counter</h1>
       <h3>{count}</h3>
         <button onClick={()=>{
             dispatch(increment())
             }}>Increment
            </button>

            <button onClick={()=>{
             dispatch(decrement())
              }}>Decrement
            </button>

             <input type="number" value={num}  onChange={(e)=>{
               setNum(e.target.value)
                     }}/>

            <button onClick={()=>{
               dispatch(incrementByAmount(Number(num)))
              }}>Increase By Amount
            </button>
    </div>
  </div>
  )
}

export default App
