// import React, { useEffect } from 'react'
// import { getPro } from './slice'
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate, useParams } from 'react-router-dom';

// const Products = () => {
  
  
//   let dispatch=useDispatch()
//   const navigate = useNavigate();
//   let {allPro,loading}=useSelector((state)=>state.counter
//   )
//   useEffect(()=>{
//     dispatch(getPro())
    
    
//   },[])
  
//   // console.log(allPro);
//     // console.log(loading);

// //  console.log( getPro());

  

 
//   return (
    
//     <div className='w-full flex gap-3 wrap '>
//       {
//       loading?<h1 className='text-3xl font-bold'>is Loaindg...</h1>:""
//     }
   
//   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
//   {allPro.map((item, i) => (
//     <div
//       key={i}
//       className="bg-gray-300 m-3 shadow-lg hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden flex flex-col"
//     >
//       {/* Product Image */}
//       <div className="h-56 w-full flex items-center justify-center bg-gray-300 overflow-hidden">
//         <img
//           src={item.image}
//           alt={item.category}
//           className="max-h-56 object-contain transform hover:scale-105 transition-transform duration-300"
//         />
//       </div>

//       {/* Product Details */}
//       <div className="p-4 flex flex-col justify-between flex-grow">
//         <h1 className="text-lg font-semibold text-gray-800 capitalize mb-2">
//           {item.category}
//         </h1>
//         <p className="text-gray-600 text-sm mb-4 line-clamp-2">
//           {item.description || "High-quality product"}
//         </p>
//         <div className="flex justify-between items-center">
//           <span className="text-xl font-bold text-amber-600">₹{item.price}</span>
//           <button onClick={() => navigate(`/products/${item.id}`)}
//           className="bg-amber-500 hover:bg-amber-600 text-white text-sm px-4 py-2 rounded-full transition-all">
//             Read More
//           </button>
//         </div>
//       </div>
//     </div>
//   ))}
// </div>


//     </div>
//   )
// }

// export default Products



import React, { useEffect, useState } from "react";
import { getPro } from "./slice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { allPro, loading } = useSelector((state) => state.counter);

  const [page, setPage] = useState(0); // current page index
  const itemsPerPage = 4; // show 4 products at a time

  useEffect(() => {
    dispatch(getPro());
  }, [dispatch]);

  // Calculate start & end index for slicing
  const start = page * itemsPerPage;
  const end = start + itemsPerPage;
  const visibleProducts = allPro.slice(start, end);

  // Pagination control
  const handleNext = () => {
    if (end < allPro.length) setPage(page + 1);
  };
  const handlePrev = () => {
    if (page > 0) setPage(page - 1);
  };

  return (
    <div className="w-full flex flex-col items-center">
    
      {loading && <h1 className="text-3xl font-bold">Loading...</h1>}

    
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {visibleProducts.map((item) => (
          <div
            key={item.id}
            className="bg-gray-300 m-3 shadow-lg hover:shadow-2xl transition-all duration-300 rounded-2xl overflow-hidden flex flex-col"
          >
           
            <div className="h-56 w-full flex items-center justify-center bg-gray-300 overflow-hidden">
              <img
                src={item.image}
                alt={item.category}
                className="max-h-56 object-contain transform hover:scale-105 transition-transform duration-300"
              />
            </div>

            
            <div className="p-4 flex flex-col justify-between flex-grow">
              <h1 className="text-lg font-semibold text-gray-800 capitalize mb-2">
                {item.category}
              </h1>
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {item.description || "High-quality product"}
              </p>
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-amber-600">
                  ₹{item.price}
                </span>
                <button
                  onClick={() => navigate(`/products/${item.id}`)}
                  className="bg-amber-500 hover:bg-amber-600 text-white text-sm px-4 py-2 rounded-full transition-all"
                >
                  Read More
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={handlePrev}
          disabled={page === 0}
          className={`px-5 py-2 rounded-full font-semibold ${
            page === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-amber-500 hover:bg-amber-600 text-white"
          }`}
        >
          ⬅ Previous
        </button>

        <button
          onClick={handleNext}
          disabled={end >= allPro.length}
          className={`px-5 py-2 rounded-full font-semibold ${
            end >= allPro.length
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-amber-500 hover:bg-amber-600 text-white"
          }`}
        >
          Next ➡
        </button>
      </div>
    </div>
  );
};

export default Products;
