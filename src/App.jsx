import React, { useReducer } from 'react'

const App = () => {
    const intialState={
        count:0
    }

    function reducer(state,action){
        switch(action.type)
        {
             case "increment":
                return {count:state.count+1};
          case "decrement":
                return {count:state.count-1};
             case   "claer" :
                return {count:0}  
        }
        
    }
    const [state,dispatch]=useReducer(reducer,intialState)
  return (
    <div>
        <h1>{state.count}</h1>
        <button onClick={()=>{dispatch({type:"increment"})}}>increment</button>
        <button onClick={()=>{dispatch({type:"decrement"})}}>increment</button>
        <button onClick={()=>{dispatch({type:"claer"})}}>clear</button>
    </div>
  )
}

export default App