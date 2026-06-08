import { FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

type Employee = {
  id: number;
  name: string;
  role: string;
  email: string;
};

const initialEmployees: Employee[] = [];

function Dashboard() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const navigate = useNavigate();

  const username = localStorage.getItem("username") || "Administrator";

  const filteredEmployees = useMemo(
    () =>
      employees.filter((employee) =>
        employee.name.toLowerCase().includes(query.toLowerCase()) ||
        employee.role.toLowerCase().includes(query.toLowerCase()) ||
        employee.email.toLowerCase().includes(query.toLowerCase())
      ),
    [employees, query]
  );

  const resetForm = () => {
    setName("");
    setRole("");
    setEmail("");
    setEditId(null);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();

    if (!name.trim() || !role.trim() || !email.trim()) {
      setStatusMessage("Please fill in all fields before saving.");
      return;
    }

    if (editId !== null) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === editId
            ? { ...employee, name, role, email }
            : employee
        )
      );
      setStatusMessage("Employee updated successfully.");
    } else {
      const newEmployee: Employee = {
        id: employees.length
          ? Math.max(...employees.map((emp) => emp.id)) + 1
          : 1,
        name,
        role,
        email,
      };
      setEmployees((current) => [...current, newEmployee]);
      setStatusMessage("Employee added successfully.");
    }

    resetForm();
  };

  const handleEdit = (employee: Employee) => {
    setName(employee.name);
    setRole(employee.role);
    setEmail(employee.email);
    setEditId(employee.id);
    setStatusMessage("Editing employee record.");
  };

  const handleDelete = (id: number) => {
    setEmployees((current) =>
      current.filter((employee) => employee.id !== id)
    );
    setStatusMessage("Employee deleted successfully.");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-4 rounded-3xl bg-white p-8 shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-500">
              Welcome back
            </p>
            <h1 className="mt-3 text-4xl font-bold text-slate-900">
              Hello, {username}
            </h1>
            <p className="mt-2 text-slate-600">
              Manage employees, update records, and track progress from one .
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-2xl bg-rose-600 px-6 py-3 text-white transition hover:bg-rose-700"
          >
            Logout
          </button>
        </header>

        <section className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="rounded-3xl bg-white p-8 shadow-lg">
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-900">
                  Employee Directory
                </h2>
                <p className="mt-2 text-slate-600">
                  Search, edit, and remove your team members with one click.
                </p>
              </div>
              <div className="w-full sm:w-auto">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search employees"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-slate-200">
              <div className="grid grid-cols-[2fr_2fr_2fr_1fr] gap-4 bg-slate-100 px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-slate-500">
                <div>Name</div>
                <div>Role</div>
                <div>Email</div>
                <div className="text-right">Actions</div>
              </div>
              <div className="die-y die-slate-200 bg-white">
                {filteredEmployees.length ? (
                  filteredEmployees.map((employee) => (
                    <div
                      key={employee.id}
                      className="grid grid-cols-[2fr_2fr_2fr_1fr] items-center gap-4 px-6 py-4 text-slate-700"
                    >
                      <div>{employee.name}</div>
                      <div>{employee.role}</div>
                      <div>{employee.email}</div>
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                          onClick={() => handleEdit(employee)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="rounded-full bg-rose-600 px-4 py-2 text-sm text-white transition hover:bg-rose-700"
                          onClick={() => handleDelete(employee.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-10 text-center text-slate-500">
                    No employees match your search.
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="rounded-3xl bg-white p-8 shadow-lg">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  {editId ? "Edit Employee" : "Add Employee"}
                </h3>
                <p className="mt-1 text-slate-600">
                  Keep your team roster up to date.
                </p>
              </div>
            </div>

            {statusMessage && (
              <div className="mb-4 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-700">
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Name
                </label>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Employee name"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Role
                </label>
                <input
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Employee role"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  placeholder="Employee email"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="rounded-2xl bg-sky-600 px-6 py-3 text-white transition hover:bg-sky-700"
                >
                  {editId ? "Update" : "Add"}
                </button>
                {editId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="rounded-2xl border border-slate-300 px-6 py-3 text-slate-700 transition hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </aside>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
