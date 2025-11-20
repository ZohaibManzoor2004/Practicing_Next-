import { revalidatePath } from 'next/cache';

// Define this OUTSIDE the UsersPage component
export async function addUser(formData: FormData) {
  'use server';
  const name = formData.get('name') as string;
  const authHeader = `Bearer ${process.env.SECRET_KEY}`;
  const body = JSON.stringify({ name });

  const response = await fetch("http://localhost:3000/api/users", {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authHeader,
    },
    body,
  });

  if (!response.ok) {
    throw new Error('Failed to add user');
  }

  // ✅ This forces the `/users` page to refetch data and re-render
  revalidatePath('/users');
}

export default async function UsersPage() {
  const res = await fetch("http://localhost:3000/api/users", { cache: "no-store" });
  if (!res.ok) {
    console.log('Failed to fetch users');
  }

  const users = await res.json();

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Users Page</h1>
      <p>This is the users data content.</p>
      
      <form className="mt-4 mb-4" action={addUser}>
        <label htmlFor="search" className="mr-2 font-medium">Add User:</label>
        <input
          type="text"
          id="search"
          name="name"
          placeholder="Name"
          className="border p-2 rounded-lg"
        />
        <button
          type="submit"
          className="ml-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Add User
        </button>
      </form>

      <ul className="mt-4 space-y-2">
        {users.map((user: { id: number; name: string }) => (
          <li key={user.id} className="border p-4 rounded hover:shadow">
            <h2 className="text-xl font-semibold">ID: {user.id}</h2>
            <p className="text-gray-700">Name: {user.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
