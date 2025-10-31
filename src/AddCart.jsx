import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { handleClicked } from './slice';

const AddCart = () => {

 let clicked=useSelector((state)=>state.counter)
let dispatch=useDispatch()

  return (
    <div className={``}>
       
        <button>vllll</button>
    </div>
  )
}

export default AddCart