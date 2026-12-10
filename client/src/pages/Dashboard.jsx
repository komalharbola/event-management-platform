
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Dashboard = () => {
  const { organization, logout } = useAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch organization events when dashboard loads
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/api/events");
        setEvents(response.data.events);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load events"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Calculate dashboard statistics
  const totalEvents = events.length;

  const publishedEvents = events.filter(
    (event) => event.status === "published"
  ).length;

  const draftEvents = events.filter(
    (event) => event.status === "draft"
  ).length;

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };
const handleDelete = async (eventId) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this event?"
  );

  if (!confirmed) return;

  try {
    const response = await api.delete(`/api/events/${eventId}`);

    // Remove deleted event from React state
    setEvents((prev) =>
      prev.filter((event) => event._id !== eventId)
    );

    toast.success(response.data.message);
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Failed to delete event"
    );
  }
};
  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* Header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Organization Dashboard
          </h1>

          <p className="mt-1 text-gray-500">
            Welcome, {organization?.name}
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/create-event")}
            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
          >
            + Create Event
          </button>

          <button
            onClick={handleLogout}
            className="rounded-lg border px-5 py-2 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-500">Total Events</p>
          <h2 className="mt-2 text-3xl font-bold">
            {totalEvents}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-500">Published Events</p>
          <h2 className="mt-2 text-3xl font-bold text-green-600">
            {publishedEvents}
          </h2>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm">
          <p className="text-gray-500">Draft Events</p>
          <h2 className="mt-2 text-3xl font-bold text-orange-500">
            {draftEvents}
          </h2>
        </div>

      </div>

      {/* Events List */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-xl font-bold">
          Your Events
        </h2>

        {loading ? (
          <p className="text-gray-500">Loading events...</p>
        ) : events.length === 0 ? (
          <div className="py-10 text-center">
            <p className="mb-4 text-gray-500">
              You haven't created any events yet.
            </p>

            <button
              onClick={() => navigate("/create-event")}
              className="rounded-lg bg-blue-600 px-5 py-2 text-white"
            >
              Create Your First Event
            </button>
          </div>
        ) : (
          <div className="space-y-4">

            {events.map((event) => (
              <div
                key={event._id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-lg border p-4"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">
                    {event.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {event.location}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {new Date(event.startDate).toLocaleString()}
                  </p>
                </div>

<div className="flex flex-wrap items-center gap-3">
  <div className="text-right">
    <span
      className={`rounded-full px-3 py-1 text-sm ${
        event.status === "published"
          ? "bg-green-100 text-green-700"
          : "bg-orange-100 text-orange-700"
      }`}
    >
      {event.status}
    </span>

    <p className="mt-2 text-sm text-gray-500">
      Capacity: {event.capacity}
    </p>
  </div>

  <button
    onClick={() => navigate(`/edit-event/${event._id}`)}
    className="rounded-lg border border-blue-600 px-3 py-2 text-sm text-blue-600 hover:bg-blue-50"
  >
    Edit
  </button>

  <button
    onClick={() => handleDelete(event._id)}
    className="rounded-lg border border-red-600 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
  >
    Delete
  </button>
</div>
                </div>
            
            ))}

          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;
