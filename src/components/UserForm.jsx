import { useState } from "react";
import { userAPI } from "../api/axios";

export default function UserForm({ reload }) {
  const [form, setForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus("");
    try {
      await userAPI.post("/user", form);
      setStatus("success: User created & notification sent");
      setForm({ name: "", email: "" });
      reload();
    } catch {
      setStatus("error: Notification service failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-lg font-semibold mb-4">Create User</h2>

      <form id="user-form" onSubmit={submit} className="space-y-4">
        <label className="block text-sm text-gray-600">Name</label>
        <input
          autoFocus
          className="w-full border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-transparent"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        <label className="block text-sm text-gray-600">Email</label>
        <input
          className="w-full border border-gray-200 p-3 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:border-transparent"
          placeholder="name@example.com"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <div className="flex items-center gap-3">
          <button
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-60 transition"
            disabled={submitting}
          >
            {submitting ? "Creating..." : "Create User"}
          </button>

          <button
            type="button"
            className="text-sm text-gray-500 hover:underline"
            onClick={() => setForm({ name: "", email: "" })}
            disabled={submitting}
          >
            Reset
          </button>
        </div>
      </form>

      {status && (
        <p className={`mt-4 text-sm ${status.startsWith("success") ? "text-green-600" : "text-red-600"}`}>
          {status.replace(/^success: |^error: /, "")}
        </p>
      )}
    </div>
  );
}
