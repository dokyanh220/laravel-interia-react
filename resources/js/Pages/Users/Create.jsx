import { router, usePage } from "@inertiajs/react";
import { useState } from "react"

function Create() {
    const [form, setForm] = useState({});
    const { errors } = usePage().props

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        router.post('/users/create', form)
    }
    
    return (
        <div className="container">
            <h2 className='text-3xl font-bold mb-3'>Create User</h2>
            <form action="" onSubmit={handleSubmit}>
                <div className="space-y-12">
                    <div className="mb-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                        <div className="sm:col-span-4">
                            <label htmlFor="name" className="block text-sm/6 font-medium">Name:</label>
                            <input onChange={handleChange} id="name" type="text" name="name" placeholder="User name" className="border border-black rounded-xs block min-w-60 grow bg-transparent py-2 pr-4 pl-2 text-base placeholder:text-gray-500 focus:outline-none sm:text-sm/6" />
                            {errors?.name && (
                                <span className="text-red-600">{errors?.name}</span>
                            )}
                        </div>
                    </div>
                    <div className="mb-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                        <div className="sm:col-span-4">
                            <label htmlFor="email" className="block text-sm/6 font-medium">Email:</label>
                            <input onChange={handleChange} id="email" type="email" name="email" placeholder="User email" className="border border-black rounded-xs block min-w-60 grow bg-transparent py-2 pr-4 pl-2 text-base placeholder:text-gray-500 focus:outline-none sm:text-sm/6" />
                            {errors?.email && (
                                <span className="text-red-600">{errors?.email}</span>
                            )}
                        </div>
                    </div>
                    <div className="mb-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                        <div className="sm:col-span-4">
                            <label htmlFor="password" className="block text-sm/6 font-medium">Password:</label>
                            <input onChange={handleChange} id="password" type="password" name="password" placeholder="User password" className="border border-black rounded-xs block min-w-60 grow bg-transparent py-2 pr-4 pl-2 text-base placeholder:text-gray-500 focus:outline-none sm:text-sm/6" />
                            {errors?.password && (
                                <span className="text-red-600">{errors?.password}</span>
                            )}
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-16 p-2 bg-blue-500 text-white font-medium rounded-md"
                    >
                        Create
                    </button>
                </div>
            </form>
        </div>
  )
}

export default Create