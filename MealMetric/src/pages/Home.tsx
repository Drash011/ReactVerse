// import { useState } from "react";

// export default function HomePage() {
//   const foodData = [
//     {
//       id: 1,
//       name: "Spicy Tuna Sushi Roll",
//       category: "Protein",
//       price: 14.99,
//       diet: "Non-Vegetarian",
//       image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800",
//     },
//     {
//       id: 2,
//       name: "Margherita Pizza",
//       category: "Carbs & Grains",
//       price: 12.50,
//       diet: "Vegetarian",
//       image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&q=80&w=800",
//     },
//     {
//       id: 3,
//       name: "Vegan Buddha Bowl",
//       category: "Vegetable",
//       price: 10.00,
//       diet: "Vegan",
//       image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
//     },
//     {
//       id: 4,
//       name: "Chicken Tikka Masala",
//       category: "Protein",
//       price: 16.00,
//       diet: "Gluten-Free",
//       image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=800",
//     }
//   ];

//   // Helper for Dietary Badge Colors (Soft, modern pastel UI)
//   const getDietBadgeStyle = (diet) => {
//     switch (diet) {
//       case 'Vegan': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
//       case 'Vegetarian': return 'bg-green-50 text-green-700 border-green-100';
//       case 'Gluten-Free': return 'bg-amber-50 text-amber-700 border-amber-100';
//       default: return 'bg-orange-50 text-orange-700 border-orange-100';
//     }
//   };

//   return (
//     <div className="min-h-screen bg-[#F8F9FA] px-4 py-12 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-7xl">
        
//         {/* Page Header */}
//         <div className="mb-10 text-center sm:text-left">
//           <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Explore Our Menu</h1>
//           <p className="mt-2 text-base text-gray-500">
//             Discover delicious meals tailored to your dietary preferences.
//           </p>
//         </div>

//         {/* Card Grid */}
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          
//           {foodData.map((food) => (
//             <div 
//               key={food.id}
//               className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-200/60 shadow-[0_2px_10px_-3px_rgba(6,81,237,0.05)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] cursor-pointer"
//             >
              
//               {/* Image Container */}
//               <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
//                 <img
//                   src={food.image}
//                   alt={food.name}
//                   className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
//                 />
                
//                 {/* Price Tag Overlay - Clean & Sharp */}
//                 <div className="absolute right-3 top-3 rounded-lg bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm">
//                   <span className="text-sm font-bold text-gray-900">
//                     ${food.price.toFixed(2)}
//                   </span>
//                 </div>
//               </div>

//               {/* Content Container */}
//               <div className="flex flex-1 flex-col p-5">
                
//                 {/* Category */}
//                 <p className="mb-1.5 text-[11px] font-bold uppercase tracking-widest text-orange-500">
//                   {food.category}
//                 </p>
                
//                 {/* Food Name */}
//                 <h3 className="text-lg font-bold text-gray-900 leading-tight transition-colors duration-200 group-hover:text-orange-600">
//                   {food.name}
//                 </h3>
                
//                 {/* Footer: Diet Badge & Action Button */}
//                 <div className="mt-auto pt-5 flex items-center justify-between">
                  
//                   {/* Dietary Badge */}
//                   <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${getDietBadgeStyle(food.diet)}`}>
//                     {food.diet}
//                   </span>

//                   {/* Add Button (Sleek circular button) */}
//                   <button 
//                     className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-gray-500 transition-all duration-300 hover:bg-gray-900 hover:text-white hover:shadow-md active:scale-95"
//                     aria-label="Add to menu"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90">
//                       <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
//                     </svg>
//                   </button>
                  
//                 </div>
//               </div>

//             </div>
//           ))}

//         </div>
//       </div>
//     </div>
//   );
// }

export default function Home () {
  (
    <>
      <h1>Home Page</h1>
    </>
  )
}