export default function UserModal({ user, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
        <h2 className="text-xl font-semibold mb-2">{user.name}</h2>

        <p><span className="font-semibold">Username:</span> {user.username}</p>
        <p><span className="font-semibold">Phone:</span> {user.phone}</p>
        <p><span className="font-semibold">Website:</span> {user.website}</p>

        <p className="mt-3">
          <span className="font-semibold">Address: </span>
          {user.address.street}, {user.address.suite}, {user.address.city}
        </p>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-gray-900 text-white py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
}
