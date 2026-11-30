// import { Linter } from 'eslint'
// import React from 'react'
// import { useForm } from 'react-hook-form'

// const MyForm = ({fruits, setFruits}) => {
//   const {register, handleSubmit,formState:{errors}} = useForm()

// const formSubmitHandler = (data) => {
//   console.log(data)
// }

//   return (
//     <div className='p-6'>
//       <h2 className='text-2xl text-gray-400 font-extrabold'>Fruits</h2>
//       <ul>
//         {fruits.map((item)=> <li key={item.id}>{item.name}</li> )}
//       </ul>
//       <form
//       onSubmit={handleSubmit(formSubmitHandler)}
//       className='flex flex-col gap-4 w-[40%] p-6'
//       action="">
//         <div>
//           <label className='label' htmlFor="name">Name</label>
//           <input {...register("name",{ required:true, minLength:3})} type="text"  id="name" />
//           {errors.name?.type === 'required' && <p className='text-sm font-semibold text-red-600 '>Name must be supplied</p>  }
//           {errors.name?.type === 'minLength' &&  <p className='text-sm font-semibold text-red-600 '>Name must be more than 3 characters long</p>  }
//         </div>
//         <div>
//            <label className='label' htmlFor="name">age</label>
//           <input {...register("age")} type="text"  id="age" />
//         </div>
//         <button type='submit ' className='btn bg-emerald-400 text-white'>Submit</button>
//       </form>
//     </div>
//   )
// }

// export default MyForm
