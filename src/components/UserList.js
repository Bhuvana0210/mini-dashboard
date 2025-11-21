
export default function UserList({ users, onSelectUser }) {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {users.map((user) => (
        <div
          key={user.id}
          className="bg-white shadow p-4 rounded-lg border hover:shadow-lg transition"
        >
          <h2 className="text-lg font-semibold">{user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
          <p className="text-gray-500 text-sm">{user.address.city}</p>

          <button
            onClick={() => onSelectUser(user)}
            className="mt-3 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-black transition"
          >
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}
