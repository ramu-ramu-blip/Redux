import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import AddCart from "./AddCart";


let intialstat={
count:0,
allPro:[],
loading:false,
clicked:false,
cart:{}
}
export let getPro=createAsyncThunk("getPro",async()=>{
   let {data}=await axios.get("https://fakestoreapi.com/products")
//    console.log(data);
   
   return data
   
})

export let counterSlice=createSlice({
    name:"counter",
    initialState:intialstat,
    reducers:{
        increment: (state) => {   
          state.count +=1
            },
          decrement: (state) => {
           state.count -=1
         },
         handleClicked:(state)=>{
            state.clicked=!state.clicked
           
         },
         addToCart: (state, action) => {
      const id = action.payload;
      state.cart[id] = (state.cart[id] || 0) + 1;
    },
    removeFromCart: (state, action) => {
      const id = action.payload;
      if (state.cart[id] > 1) {
        state.cart[id] -= 1;
      } else {
        delete state.cart[id]; // remove when 0
      }
    },

    },
    extraReducers:(builder)=>{ 
        builder.addCase(getPro.fulfilled,(state,action)=>{
            // console.log(state);
            state.allPro=action.payload
            console.log(action.payload);
             state.loading=false
            
        }).addCase(getPro.pending,(state)=>{
            state.loading=true
        })
    }
     



})
export let {increment,decrement,handleClicked,addToCart,removeFromCart}=counterSlice.actions
export default counterSlice.reducer


