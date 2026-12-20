
import { useEffect, useState } from "react";
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
  RefreshCw
} from "lucide-react";

import {
  getIncidents,
  createIncident,
  updateIncident,
  deleteIncident,
  getIncidentStats
} from "./services/api";

const initialForm = {
  title: "",
  description: "",
  service: "",
  severity: "Medium"
};

function App() {
  const [incidents, setIncidents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [severityFilter, setSeverityFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Dashboard statistics
  const [statsData, setStatsData] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    critical: 0
  });

  // Fetch incidents with filters
  const fetchIncidents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getIncidents({
        search: debouncedSearch || undefined,
        status: statusFilter || undefined,
        severity: severityFilter || undefined
      });

      setIncidents(response.data.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load incidents."
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      const response = await getIncidentStats();
      setStatsData(response.data.data);
    } catch (err) {
      console.error("Stats loading failed:", err);
    }
  };

  // Load incidents whenever filters change
  useEffect(() => {
    fetchIncidents();
  }, [debouncedSearch, statusFilter, severityFilter]);

  // Load statistics independently
  useEffect(() => {
    fetchStats();
  }, [incidents]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // Create incident
  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      setError("");

      await createIncident(form);

      setForm(initialForm);
      setShowForm(false);

      await Promise.all([
        fetchIncidents(),
        fetchStats()
      ]);

    } catch (err) {
      setError(
        err.response?.data?.errors?.join(", ") ||
        err.response?.data?.message ||
        "Could not create incident."
      );
    }
  };

  // Update incident status
  const handleStatusChange = async (id, status) => {
    try {
      setError("");

      await updateIncident(id, { status });

      await Promise.all([
        fetchIncidents(),
        fetchStats()
      ]);

    } catch (err) {
      setError(
        err.response?.data?.errors?.join(", ") ||
        err.response?.data?.message ||
        "Unable to update incident."
      );
    }
  };

  // Delete incident
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this incident?")) return;

    try {
      setError("");

      await deleteIncident(id);

      await Promise.all([
        fetchIncidents(),
        fetchStats()
      ]);

    } catch (err) {
      setError("Unable to delete incident.");
    }
  };

  // Statistics values
  const total = statsData.total;
  const open = statsData.open;
  const progress = statsData.inProgress;
  const resolved = statsData.resolved;

  const stats = [
    {
      title: "Total Incidents",
      value: total,
      icon: Activity,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Open",
      value: open,
      icon: AlertCircle,
      color: "text-red-600",
      bg: "bg-red-50"
    },
    {
      title: "In Progress",
      value: progress,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50"
    },
    {
      title: "Resolved",
      value: resolved,
      icon: CheckCircle2,
      color: "text-green-600",
      bg: "bg-green-50"
    }
  ];

  // Badge colors
  const badgeColor = (value) => {
    const colors = {
      Critical: "bg-red-100 text-red-700",
      High: "bg-orange-100 text-orange-700",
      Medium: "bg-yellow-100 text-yellow-700",
      Low: "bg-blue-100 text-blue-700",
      Open: "bg-red-100 text-red-700",
      "In Progress": "bg-orange-100 text-orange-700",
      Resolved: "bg-green-100 text-green-700"
    };

    return colors[value] || "bg-gray-100 text-gray-700";
  };

  return (
    <div className="min-h-screen flex bg-slate-50">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-white p-6 hidden md:block">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-blue-600 p-2 rounded-lg">
            <ShieldAlert size={24} />
          </div>

          <div>
            <h1 className="font-bold text-xl">OpsDesk</h1>
            <p className="text-xs text-slate-400">
              Incident Management
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-500 mb-4">
          WORKSPACE
        </p>

        <div className="bg-blue-600 rounded-lg p-3 flex gap-3">
          <LayoutDashboard size={19} />
          Dashboard
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6">
          <p className="text-xs text-slate-500">
            OPERATIONS
          </p>

          <div className="mt-4 flex items-center gap-3 text-slate-300">
            <Activity size={18} />
            Incident monitoring
          </div>
        </div>

        <div className="mt-16 text-xs text-slate-500">
          MERN STACK PROJECT
          <p className="mt-1">Version 1.0.0</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 md:p-9 min-w-0">

        <header className="flex flex-wrap justify-between items-center gap-4 mb-9">
          <div>
            <p className="text-sm text-slate-500">
              Workspace / Dashboard
            </p>

            <h2 className="text-3xl font-bold mt-2">
              Incident Overview
            </h2>

            <p className="text-slate-500 mt-1">
              Monitor and manage your infrastructure incidents.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg flex items-center gap-2"
          >
            <Plus size={19} />
            Create Incident
          </button>
        </header>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mb-5">
            {error}
          </div>
        )}

        {/* Statistics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-9">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
              >
                <div className="flex justify-between">
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                    <Icon size={21} />
                  </div>
                </div>

                <h3 className="text-3xl font-bold mt-4">
                  {stat.value}
                </h3>
              </div>
            );
          })}
        </section>

        {/* Incident Table */}
        <section className="bg-white rounded-xl border border-slate-200 shadow-sm">

          <div className="p-5 border-b border-slate-200 flex flex-wrap justify-between gap-4">
            <div>
              <h3 className="font-bold text-lg">
                Recent Incidents
              </h3>

              <p className="text-sm text-slate-500">
                Track and manage reported issues.
              </p>
            </div>

            <button
              onClick={() => {
                fetchIncidents();
                fetchStats();
              }}
              className="border rounded-lg px-3 py-2 flex items-center gap-2 text-sm"
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          {/* Filters */}
          <div className="p-5 flex flex-wrap gap-3">

            <div className="relative flex-1 min-w-40">
              <Search
                size={18}
                className="absolute left-3 top-3 text-slate-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search incidents..."
                className="border rounded-lg pl-10 pr-3 py-2 w-full outline-blue-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="">All Statuses</option>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="border rounded-lg px-3 py-2"
            >
              <option value="">All Severities</option>
              <option>Critical</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="p-4">Incident</th>
                  <th className="p-4">Service</th>
                  <th className="p-4">Severity</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="p-10 text-center">
                      Loading incidents...
                    </td>
                  </tr>
                ) : incidents.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-10 text-center text-slate-500">
                      No incidents found.
                    </td>
                  </tr>
                ) : (
                  incidents.map((incident) => (
                    <tr
                      key={incident._id}
                      className="border-t border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-4">
                        <p className="font-semibold">
                          {incident.title}
                        </p>

                        <p className="text-xs text-slate-500 mt-1">
                          {incident.description}
                        </p>
                      </td>

                      <td className="p-4 text-sm">
                        {incident.service}
                      </td>

                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeColor(incident.severity)}`}>
                          {incident.severity}
                        </span>
                      </td>

                      <td className="p-4">
                        <select
                          value={incident.status}
                          onChange={(e) =>
                            handleStatusChange(
                              incident._id,
                              e.target.value
                            )
                          }
                          className={`text-xs font-semibold border-0 rounded-full px-3 py-2 ${badgeColor(incident.status)}`}
                        >
                          <option>Open</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => handleDelete(incident._id)}
                          className="text-red-500 hover:bg-red-50 p-2 rounded-lg"
                          aria-label={`Delete ${incident.title}`}
                        >
                          <Trash2 size={17} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>

          <div className="p-4 border-t text-sm text-slate-500">
            Showing {incidents.length} incidents
          </div>

        </section>

        {/* Create Incident Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center p-4 z-50">

            <div className="bg-white rounded-xl p-6 w-full max-w-lg shadow-xl">

              <h3 className="text-xl font-bold mb-5">
                Create New Incident
              </h3>

              <form onSubmit={handleCreate} className="space-y-4">

                <input
                  required
                  minLength={3}
                  maxLength={100}
                  placeholder="Incident title"
                  value={form.title}
                  onChange={(e) =>
                    setForm({ ...form, title: e.target.value })
                  }
                  className="border rounded-lg p-3 w-full"
                />

                <textarea
                  required
                  maxLength={1000}
                  placeholder="Describe the incident"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="border rounded-lg p-3 w-full"
                  rows="3"
                />

                <input
                  required
                  placeholder="Affected service"
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="border rounded-lg p-3 w-full"
                />

                <select
                  value={form.severity}
                  onChange={(e) =>
                    setForm({ ...form, severity: e.target.value })
                  }
                  className="border rounded-lg p-3 w-full"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>

                <div className="flex gap-3 pt-3">

                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 border rounded-lg p-3"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 bg-blue-600 text-white rounded-lg p-3"
                  >
                    Create Incident
                  </button>

                </div>

              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;
