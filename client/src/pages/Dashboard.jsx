
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  Plus,
  LogOut,
  Ticket,
  MapPin,
  Clock3,
  Pencil,
  Trash2,
  Globe,
  FilePenLine,
  Sparkles,
  ArrowUpRight,
  CalendarCheck,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Dashboard = () => {
  const { organization, logout } = useAuth();
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [stats, setStats] = useState(null);
  const [recentRegistrations, setRecentRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  const fetchDashboardData = async () => {
    try {
      const [eventsResponse, dashboardResponse] = await Promise.all([
        api.get("/api/events"),
        api.get("/api/dashboard"),
      ]);

      setEvents(eventsResponse.data.events || []);
      setStats(dashboardResponse.data.stats);
      setRecentRegistrations(
        dashboardResponse.data.recentRegistrations || []
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handlePublish = async (eventId) => {
    try {
      const response = await api.patch(
        `/api/events/${eventId}/publish`
      );

      toast.success(response.data.message || "Event status updated");
      await fetchDashboardData();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update event"
      );
    }
  };

  const handleDelete = async (eventId) => {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      const response = await api.delete(`/api/events/${eventId}`);
      toast.success(response.data.message || "Event deleted");
      await fetchDashboardData();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete event"
      );
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const closeMobileMenu = () => setMobileMenu(false);

  const statCards = [
    {
      label: "Total events",
      value: stats?.totalEvents ?? 0,
      icon: CalendarDays,
      note: "Events created",
    },
    {
      label: "Published events",
      value: stats?.activeEvents ?? 0,
      icon: Globe,
      note: "Live to the public",
    },
    {
      label: "Registrations",
      value: stats?.totalRegistrations ?? 0,
      icon: Users,
      note: "Total participants",
    },
    {
      label: "Upcoming events",
      value: stats?.upcomingEvents ?? 0,
      icon: CalendarCheck,
      note: "Scheduled events",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6EF]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#E8EFE4] border-t-[#214D3B]" />
          <p className="text-sm font-medium text-[#879587]">
            Preparing your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6EF] text-[#294333]">

      {/* Mobile overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-[#142B21]/50 backdrop-blur-sm md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#214D3B] text-white shadow-xl transition-transform duration-300 md:translate-x-0 ${
          mobileMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9B96E] text-[#214D3B]">
              <Ticket size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold tracking-wide">
                EventFlow
              </h2>
              <p className="text-[10px] uppercase tracking-[2px] text-[#D6E4D3]">
                Event management
              </p>
            </div>
          </div>

          <button
            onClick={closeMobileMenu}
            className="rounded-lg p-2 text-white/70 transition hover:bg-white/10 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
            Workspace
          </p>

          <button className="flex w-full items-center gap-3 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/10">
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button
            onClick={() => {
              navigate("/participants");
              closeMobileMenu();
            }}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <Users size={19} />
            Participants
          </button>

          <button
            onClick={() => {
              navigate("/create-event");
              closeMobileMenu();
            }}
            className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <Plus size={19} />
            Create event
          </button>
        </div>

        {/* Organization card */}
        <div className="mt-auto p-4">
          <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <div className="mb-3 flex items-center gap-2 text-[#D9B96E]">
              <Sparkles size={16} />
              <span className="text-xs font-semibold">
                Your workspace
              </span>
            </div>

            <p className="break-words text-sm font-semibold text-white">
              {organization?.name || "Organization"}
            </p>

            <p className="mt-1 text-xs leading-5 text-white/50">
              Manage your events in one place.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/60 transition hover:bg-red-400/10 hover:text-red-200"
          >
            <LogOut size={18} />
            Sign out
          </button>

          <p className="mt-5 text-center text-[10px] tracking-wider text-white/30">
            EVENTFLOW © 2026
          </p>
        </div>
      </aside>

      {/* Main area */}
      <main className="min-h-screen md:ml-64">

        {/* Top navigation */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E5E9DF] bg-[#F7F6EF]/95 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-xl border border-[#E1E8DD] bg-white p-2 text-[#426B4B] transition hover:bg-[#E8EFE4] md:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-xs font-medium text-[#879587]">
                Workspace / Overview
              </p>
              <h1 className="text-lg font-bold text-[#214D3B]">
                Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-[#294333]">
                {organization?.name || "Organization"}
              </p>
              <p className="text-xs text-[#879587]">
                Administrator
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE7D8] bg-[#E8EFE4] text-sm font-bold text-[#214D3B]">
              {(organization?.name || "O").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-9 p-5 sm:p-8 lg:p-10">

          {/* Welcome banner */}
          <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#214D3B] via-[#315F46] to-[#527B55] p-7 text-white shadow-xl shadow-[#214D3B]/10 sm:p-10">
            <div className="relative z-10 max-w-xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-[#E8EFE4]">
                <Sparkles size={14} />
                Your event workspace
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                Welcome back,
                <br />
                {organization?.name || "Organizer"}!
              </h2>

              <p className="mt-4 max-w-md text-sm leading-7 text-white/75 sm:text-base">
                Here's what's happening with your events. Create memorable
                experiences and keep your participants connected.
              </p>

              <button
                onClick={() => navigate("/create-event")}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#F7F6EF] px-5 py-3 text-sm font-bold text-[#214D3B] shadow-lg transition hover:-translate-y-0.5 hover:bg-white"
              >
                <Plus size={18} />
                Create new event
                <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[40px] border-white/[0.07]" />
            <div className="pointer-events-none absolute -bottom-32 right-28 h-72 w-72 rounded-full bg-[#D9B96E]/10 blur-2xl" />

            <CalendarDays
              className="pointer-events-none absolute bottom-8 right-12 hidden rotate-12 text-white/[0.10] sm:block"
              size={190}
              strokeWidth={1}
            />
          </section>

          {/* Statistics */}
          <section>
            <div className="mb-5">
              <h2 className="text-lg font-bold text-[#214D3B]">
                Overview
              </h2>
              <p className="mt-1 text-sm text-[#879587]">
                Your organization's performance at a glance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {statCards.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="group rounded-2xl border border-[#E5E9DF] bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#C8D8C2] hover:shadow-lg hover:shadow-[#214D3B]/5"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium text-[#879587]">
                          {item.label}
                        </p>

                        <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#214D3B]">
                          {item.value}
                        </h3>
                      </div>

                      <div className="rounded-xl bg-[#E8EFE4] p-3 text-[#426B4B] transition group-hover:bg-[#214D3B] group-hover:text-white">
                        <Icon size={22} />
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-[#A0AA9D]">
                      {item.note}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Recent registrations */}
          <section className="overflow-hidden rounded-2xl border border-[#E5E9DF] bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF0E9] px-6 py-5">
              <div>
                <h2 className="font-bold text-[#214D3B]">
                  Recent registrations
                </h2>
                <p className="mt-1 text-xs text-[#879587]">
                  The latest participants joining your events.
                </p>
              </div>

              <button
                onClick={() => navigate("/participants")}
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#426B4B] transition hover:text-[#214D3B]"
              >
                View all <ChevronRight size={16} />
              </button>
            </div>

            {recentRegistrations.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8EFE4] text-[#426B4B]">
                  <Users size={23} />
                </div>

                <p className="font-semibold text-[#294333]">
                  No registrations yet
                </p>

                <p className="mt-1 text-sm text-[#879587]">
                  Your participants will appear here once they register.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#EDF0E9]">
                {recentRegistrations.map((registration) => (
                  <div
                    key={registration._id}
                    className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 transition hover:bg-[#F7F8F3]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8EFE4] font-bold text-[#426B4B]">
                        {(registration.participantName || "P")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#294333]">
                          {registration.participantName || "Participant"}
                        </p>

                        <p className="truncate text-xs text-[#879587]">
                          {registration.participantEmail}
                        </p>

                        <p className="mt-1 truncate text-xs font-medium text-[#426B4B]">
                          {registration.event?.title || "Event"}
                        </p>
                      </div>
                    </div>

                    <p className="shrink-0 text-xs text-[#879587]">
                      {new Date(registration.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Events */}
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#214D3B]">
                  Your events
                </h2>
                <p className="mt-1 text-sm text-[#879587]">
                  Create, manage and publish your events.
                </p>
              </div>

              <button
                onClick={() => navigate("/create-event")}
                className="inline-flex items-center gap-2 rounded-xl bg-[#214D3B] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#214D3B]/10 transition hover:bg-[#183B2C]"
              >
                <Plus size={17} />
                Add event
              </button>
            </div>

            {events.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-[#DCE5D8] bg-white px-6 py-16 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFE4] text-[#426B4B]">
                  <CalendarDays size={30} />
                </div>

                <h3 className="text-lg font-bold text-[#214D3B]">
                  Your next big event starts here
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#879587]">
                  Create your first event, publish its page and start
                  collecting registrations.
                </p>

                <button
                  onClick={() => navigate("/create-event")}
                  className="mt-6 rounded-xl bg-[#214D3B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#183B2C]"
                >
                  Create your first event
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                {events.map((event) => (
                  <article
                    key={event._id}
                    className="overflow-hidden rounded-2xl border border-[#E5E9DF] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#214D3B]/5"
                  >
                    {event.coverImage ? (
                      <img
                        src={event.coverImage}
                        alt={event.title}
                        className="h-44 w-full object-cover"
                      />
                    ) : (
                      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-[#E8EFE4] to-[#DCE8D7]">
                        <CalendarDays
                          size={64}
                          strokeWidth={1}
                          className="text-[#A6BE9F]"
                        />
                        <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full border-[20px] border-white/30" />
                      </div>
                    )}

                    <div className="p-5">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="break-words text-lg font-bold text-[#214D3B]">
                            {event.title}
                          </h3>

                          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#879587]">
                            <span className="flex items-center gap-1.5">
                              <MapPin size={14} />
                              {event.location}
                            </span>

                            <span className="flex items-center gap-1.5">
                              <Clock3 size={14} />
                              {new Date(event.startDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-bold capitalize ${
                            event.status === "published"
                              ? "bg-[#E8EFE4] text-[#426B4B]"
                              : "bg-[#F8F0DC] text-[#92702E]"
                          }`}
                        >
                          {event.status}
                        </span>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#EDF0E9] pt-4">
                        <div>
                          <p className="text-xs text-[#879587]">
                            Capacity
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#294333]">
                            {event.capacity} people
                          </p>
                        </div>

                        <div className="flex flex-wrap justify-end gap-2">
                          <button
                            title="Edit event"
                            onClick={() =>
                              navigate(`/edit-event/${event._id}`)
                            }
                            className="rounded-lg border border-[#E1E8DD] p-2.5 text-[#426B4B] transition hover:border-[#B8CEB0] hover:bg-[#E8EFE4]"
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            title="Build registration form"
                            onClick={() =>
                              navigate(`/events/${event._id}/registration-form`)
                            }
                            className="rounded-lg border border-[#E1E8DD] p-2.5 text-[#426B4B] transition hover:border-[#B8CEB0] hover:bg-[#E8EFE4]"
                          >
                            <FilePenLine size={16} />
                          </button>

                          <button
                            title="Delete event"
                            onClick={() => handleDelete(event._id)}
                            className="rounded-lg border border-[#E1E8DD] p-2.5 text-[#879587] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 size={16} />
                          </button>

                          <button
                            onClick={() => handlePublish(event._id)}
                            className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                              event.status === "published"
                                ? "border border-[#E7D6A9] bg-[#F8F0DC] text-[#92702E] hover:bg-[#F3E7C8]"
                                : "bg-[#214D3B] text-white hover:bg-[#183B2C]"
                            }`}
                          >
                            {event.status === "published"
                              ? "Unpublish"
                              : "Publish"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <footer className="pb-2 pt-2 text-center text-xs text-[#A0AA9D]">
            Made for better events. © 2026 EventFlow.
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
