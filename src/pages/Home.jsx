import { useEffect, useState } from "react";
import { userAPI } from "../api/axios";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";

export default function Home() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await userAPI.get("/user");
    setUsers(res.data.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white p-6">
      <header className="max-w-5xl mx-auto flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold shadow-lg">μS</div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-800">Microservices Admin</h1>
            <p className="text-sm text-gray-500">Manage users and notifications</p>
          </div>
        </div>
        <div className="text-sm text-gray-500">Jan 2026</div>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        <section className="md:col-span-2">
<UserList users={users} reload={loadUsers} />
        </section>

        <aside className="md:col-span-1">
          <UserForm reload={loadUsers} />

          <div className="mt-4 p-4 bg-white rounded-xl shadow-sm text-sm text-gray-600">
            Tip: Click a user entry to view details (coming soon).
          </div>
        </aside>
      </main>
    </div>
  );
}
