import { useState } from "react";

const ProfilePage = () => {
  const [user, setUser] = useState({
    name: "Raji",
    email: "rajiraji7899@gmail.com",
    profilePic: "https://via.placeholder.com/150",
  });

  const [editMode, setEditMode] = useState(false);
  const [updatedUser, setUpdatedUser] = useState({ ...user });

  const handleChange = (e) => {
    setUpdatedUser({ ...updatedUser, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    setUser(updatedUser);
    setEditMode(false);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
        <div className="flex flex-col items-center">
          <img
            src={user.profilePic}
            alt="Profile"
            className="w-24 h-24 rounded-full border-2 border-gray-300"
          />
          {editMode ? (
            <input
              type="text"
              name="name"
              value={updatedUser.name}
              onChange={handleChange}
              className="mt-2 px-3 py-2 border rounded w-full text-center"
            />
          ) : (
            <h2 className="mt-2 text-xl font-semibold">{user.name}</h2>
          )}
          {editMode ? (
            <input
              type="email"
              name="email"
              value={updatedUser.email}
              onChange={handleChange}
              className="mt-2 px-3 py-2 border rounded w-full text-center"
            />
          ) : (
            <p className="text-gray-600">{user.email}</p>
          )}
        </div>

        <div className="mt-4 flex justify-center">
          {editMode ? (
            <>
              <button
                onClick={handleSave}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg mr-2 hover:bg-blue-600"
              >
                Save
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
