import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { handleClicked } from "./slice";
import AddCart from "./AddCart";

const ReadMore = () => {
  const { id } = useParams();
  let navigate=useNavigate()
  const { allPro ,clicked,cart} = useSelector((state) => state.counter);
  const hadleclick=()=>{  
   navigate("/products")
  }
 let dispatch= useDispatch()

// console.log(clicked);

  const product = allPro.find((p) => p.id === parseInt(id));
   const isInCart = cart[product.id] || false;

  if (!product) {
    return <h2 className="text-center text-2xl font-semibold mt-10">Product not found!</h2>;
  }

  return (
    <div className="p-8 flex flex-col md:flex-row items-center justify-center gap-10 bg-gray-100 min-h-screen">
     
      <div className="w-full md:w-1/3 flex justify-center">
        <img
          src={product.image}
          alt={product.title}
          className="w-80 h-80 object-contain rounded-xl shadow-lg bg-gray-200 p-4"
        />
      </div>

      
      <div className="w-full md:w-1/2 bg-gray-300 shadow-lg rounded-xl p-6">
    <div className="relative left-130 "><button   onClick={hadleclick}
        className="pl-3 m-3.5 pr-3 pt-1 pb-1 rounded-2xl  ">❌
    </button>
                
    </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>
        <p className="text-gray-600 text-lg mb-4">{product.description}</p>
        <p className="text-amber-600 text-2xl font-semibold mb-2">₹{product.price}</p>
        <p className="text-sm text-gray-500">Category: {product.category}</p>

       
        <button  onClick={()=>{dispatch(handleClicked())}}
        className="mt-6 bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-full transition-all">
          Add to Cart
        </button>
        
      </div>

      
    </div>
  );
};

export default ReadMore;