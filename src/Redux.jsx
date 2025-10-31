import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment } from './slice'
import { Link } from 'react-router-dom'

const Redux = () => {
   const counte= useSelector((state)=>state.counter.count)
   const dispatch=useDispatch()
//    console.log(dispatch);
   
    // console.log(count);
    
  return (
    <div>
        <h1>{counte}</h1>
        <button className='p-2 bg-amber-600 rounded-2xl m-3' onClick={()=>{dispatch(increment( ))}}> Increment </button>
        <button className='p-2 bg-indigo-400 rounded-2xl m-3' onClick={()=>{dispatch(decrement( ))}}> decrement </button> <br />
        <Link to={"/products"}>Products </Link>
    </div>
  )
}

export default Redux