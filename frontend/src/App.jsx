
import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const API_URL = "http://localhost:5000/api/jobs";

  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("Applied");
  const [notes, setNotes] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // Get jobs from MongoDB
  const fetchJobs = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Unable to fetch jobs");
      const data = await response.json();
      setJobs(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Add or update a job
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!company.trim() || !role.trim()) {
      setError("Company name and job role are required.");
      return;
    }

    const jobData = { company, role, location, status, notes };

    try {
      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(jobData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      resetForm();
      fetchJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  // Fill the form for editing
  const handleEdit = (job) => {
    setCompany(job.company);
    setRole(job.role);
    setLocation(job.location || "");
    setStatus(job.status || "Applied");
    setNotes(job.notes || "");
    setEditingId(job._id);
  };

  // Delete a job
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Unable to delete job");
      }

      fetchJobs();
    } catch (err) {
      setError(err.message);
    }
  };

  // Clear the form
  const resetForm = () => {
    setCompany("");
    setRole("");
    setLocation("");
    setStatus("Applied");
    setNotes("");
    setEditingId(null);
    setError("");
  };

  // Search and filter jobs
  const filteredJobs = jobs.filter((job) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      job.company.toLowerCase().includes(search) ||
      job.role.toLowerCase().includes(search);

    const matchesStatus =
      filterStatus === "All" || job.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="app">
      <header className="hero">
        <h1>JobTrack</h1>
        <p>Track your job applications in one place.</p>
      </header>

      <main>
        <section className="form-section">
          <h2>{editingId ? "Update Job" : "Add New Job"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
            />

            <input
              type="text"
              placeholder="Job Role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />

            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>

            <textarea
              placeholder="Notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">
              {editingId ? "Update Job" : "Add Job"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </form>
        </section>

        <section className="jobs-section">
          <h2>My Job Applications ({filteredJobs.length})</h2>

          {/* Search box */}
          <input
            type="text"
            placeholder="Search by company or job role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {/* Status filter */}
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Selected">Selected</option>
            <option value="Rejected">Rejected</option>
          </select>

          {filteredJobs.length === 0 ? (
            <p>No matching job applications found.</p>
          ) : (
            filteredJobs.map((job) => (
              <div className="job-card" key={job._id}>
                <h3>{job.company}</h3>
                <p>{job.role}</p>
                <p>{job.location}</p>
                <span className="status">{job.status}</span>
                <p>{job.notes}</p>

                <button onClick={() => handleEdit(job)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(job._id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

