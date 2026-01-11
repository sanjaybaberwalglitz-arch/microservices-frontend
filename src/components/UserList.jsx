import { useState, useMemo } from "react";
import { userAPI } from "../api/axios";

export default function UserList({ users = [], reload }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("newest"); 

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = users.slice();
    if (q) {
      list = list.filter((u) => (u.name || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q));
    }

    if (sort === "a-z") list.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
    if (sort === "z-a") list.sort((a, b) => (b.name || "").localeCompare(a.name || ""));

    return list;
  }, [users, query, sort]);

  const scrollToForm = () => {
    const el = document.getElementById("user-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    const input = el?.querySelector("input");
    input?.focus();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-2">
      <div className="flex items-start justify-between mb-4 gap-4">
        <div>
          <h2 className="text-lg font-semibold">Users</h2>
          <p className="text-sm text-gray-500">{users.length} total</p>
        </div>

        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or email..."
            className="border border-gray-200 p-2 rounded-md text-sm focus:ring-2 focus:ring-indigo-200"
            aria-label="Search users"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-200 p-2 rounded-md text-sm"
            aria-label="Sort users"
          >
            <option value="newest">Newest</option>
            <option value="a-z">Name: A → Z</option>
            <option value="z-a">Name: Z → A</option>
          </select>

          <button
            onClick={scrollToForm}
            className="bg-indigo-600 text-white px-3 py-2 rounded-md text-sm hover:bg-indigo-700"
          >
            New User
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <svg className="mx-auto h-16 w-16 text-indigo-200" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a3 3 0 11-6 0 3 3 0 016 0zM4.5 19.5a7.5 7.5 0 0115 0" />
          </svg>
          <div className="mt-4 font-medium">No users found.</div>
          <div className="mt-2 text-sm text-gray-500">Create the first user using the button on the right.</div>
        </div>
      ) : (
        <ul className="space-y-3">
          {filtered.map((user) => {
            const initials = (user.name || "").split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();
            return (
              <li
                key={user.id}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-transform transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold">{initials || "U"}</div>
                  <div>
                    <div className="font-medium text-gray-800">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </div>
                </div>

                   
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
