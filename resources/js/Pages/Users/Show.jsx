import { Link } from '@inertiajs/react'
import { useState } from 'react'

function Show({ users }) {
  return (
    <div className='container'>
      <h2 className='text-3xl font-bold mb-3'>User List</h2>
      <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
          <tr>
            <th className="px-4 py-3">ID</th>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3 text-center">Edit</th>
            <th className="px-4 py-3 text-center">Delete</th>
          </tr>
        </thead>
  
        <tbody className="divide-y divide-gray-200 bg-white">
          {users.data.map((user, index) => (
            <tr
              key={user.id}
              className="hover:bg-gray-50 transition"
            >
              <td className="px-4 py-3">{user.id}</td>
              <td className="px-4 py-3 font-medium text-gray-900">
                {user.name}
              </td>
              <td className="px-4 py-3">{user.email}</td>
  
              <td className="px-4 py-3 text-center">
                <Link
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Edit
                </Link>
              </td>
  
              <td className="px-4 py-3 text-center">
                <Link
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </Link>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
      <div className='w-full px-8 flex justify-between items-baseline'>
        <Link
          href="users/create"
          className="text-blue-500 hover:text-blue-800 font-medium underline"
        >
          Create
        </Link>
        <div className="flex justify-center gap-2 mt-4">
          {users.links.map((link, index) => (
            <Link
              key={index}
              href={link.url ?? "#"}
              disabled={!link.url}
              className={`
                px-3 py-1 rounded-md text-sm
                ${link.active
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"}
                ${!link.url && "opacity-50 cursor-not-allowed"}
              `}
              dangerouslySetInnerHTML={{ __html: link.label }}
            />
          ))}

        </div>
      </div>
    </div>
  )
}

export default Show