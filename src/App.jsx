import { useForm} from "react-hook-form"
import './App.css'

function App() {
   const {
    register,
    handleSubmit,
    watch,
    formState: { errors ,isSubmitting},
  } = useForm();

  async function onSubmit(data) {
  await new Promise((resolve) =>
    setTimeout(resolve, 5000)
  );
  console.log("submitting done", data);
}

  return (
    
    <div className="min-h-screen flex justify-center items-center">
     <form className="space-y-4 bg-gray-200 p-10 rounded-lg shadow-md" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-bold text-center mb-6">Registration Form</h1>
        <div className="flex flex-col">
          <label>First Name:</label>
          <input 
           type="text"
           className="border border-gray-400 w-55 rounded"
          {...register("firstName", {
             required: "First name is required",
             minLength: {
             value: 3,
             message: "Minimum 3 characters required",
          },
          })}
          />
          {errors.firstName && (
            <p className="text-red-500 text-sm mt-1">
               {errors.firstName.message}
            </p>
          )}
        </div>
        <div className="flex flex-col">
          <label>Middle Name:</label>
          <input
           type="text"
           className="border border-gray-400 w-55 rounded"
           {...register("middleName")}
           />
        </div>
        <div className="flex flex-col">
           <label>Last Name:</label>
           <input 
           type="text"
           className="border border-gray-400 w-55 rounded"
           {...register("lastName")}
           />
        </div>
           <input
             type="submit"
              className={`text-white rounded p-2 block mx-auto cursor-pointer w-40 ${
               isSubmitting
                   ? "bg-gray-700 cursor-not-allowed"
                   : "bg-blue-500 hover:bg-blue-600"
              }`}
             disabled={isSubmitting}
             value={isSubmitting?"Submitting":"Submit"}

            />

      </form>
   </div>
  
  )
  
}

export default App
