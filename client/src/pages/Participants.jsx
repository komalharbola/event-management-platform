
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
  Download,
  Search,
  Mail,
  SlidersHorizontal,
  Menu,
  X,
  Leaf,
  ChevronRight,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Participants = () => {
  const navigate = useNavigate();
  const { organization, logout } = useAuth();

  const [registrations, setRegistrations] = useState([]);
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [eventId, setEventId] = useState("");
  const [ticketCategoryId, setTicketCategoryId] = useState("");
  const [loading, setLoading] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);

  const selectedEvent = events.find((event) => event._id === eventId);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get("/api/events");
        setEvents(response.data.events || []);
      } catch (error) {
        toast.error("Unable to load events");
      }
    };

    fetchEvents();
  }, []);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        setLoading(true);

        const response = await api.get("/api/registrations", {
          params: {
            search,
            eventId,
            ticketCategoryId,
          },
        });

        setRegistrations(response.data.registrations || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load participants"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, [search, eventId, ticketCategoryId]);

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };

  const closeMobileMenu = () => setMobileMenu(false);

  const exportCSV = () => {
    if (registrations.length === 0) {
      toast.error("No participants to export");
      return;
    }

    const answerLabels = [
      ...new Set(
        registrations.flatMap((registration) =>
          (registration.answers || []).map((answer) => answer.fieldLabel)
        )
      ),
    ];

    const headers = [
      "Registration ID",
      "Participant Name",
      "Email",
      "Event",
      "Ticket Category",
      "Registration Date",
      ...answerLabels,
    ];

    const rows = registrations.map((registration) => {
      const answerValues = answerLabels.map((label) => {
        const answer = registration.answers?.find(
          (item) => item.fieldLabel === label
        );

        return answer?.value ?? "";
      });

      return [
        registration.registrationId,
        registration.participantName,
        registration.participantEmail,
        registration.event?.title || "",
        registration.ticketCategoryName,
        new Date(registration.createdAt).toLocaleString(),
        ...answerValues,
      ];
    });

    const escapeCSV = (value) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCSV).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "event-participants.csv";
    link.click();

    URL.revokeObjectURL(url);
    toast.success("CSV downloaded");
  };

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
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 pt-8">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/40">
            Workspace
          </p>

          <button
            onClick={() => {
              navigate("/dashboard");
              closeMobileMenu();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </button>

          <button className="mt-2 flex w-full items-center gap-3 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/10">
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

        <div className="mt-auto p-4">
          <div className="mb-4 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
            <div className="mb-3 flex items-center gap-2 text-[#D9B96E]">
              <Leaf size={16} />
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

      {/* Main content */}
      <main className="min-h-screen md:ml-64">

        {/* Top bar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E5E9DF] bg-[#F7F6EF]/95 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenu(true)}
              className="rounded-xl border border-[#E1E8DD] bg-white p-2 text-[#426B4B] md:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-xs font-medium text-[#879587]">
                Workspace / Management
              </p>
              <h1 className="text-lg font-bold text-[#214D3B]">
                Participants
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

        <div className="mx-auto max-w-[1500px] space-y-8 p-5 sm:p-8 lg:p-10">

          {/* Page heading */}
          <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E8EFE4] px-3 py-1.5 text-xs font-semibold text-[#426B4B]">
                <Users size={14} />
                ORGANIZER WORKSPACE
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-[#214D3B] sm:text-4xl">
                Participant directory
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#879587] sm:text-base">
                Keep track of everyone joining your events. Search
                registrations, explore guest details and manage your
                participant list.
              </p>
            </div>

            <button
              onClick={exportCSV}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#214D3B] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#214D3B]/10 transition hover:-translate-y-0.5 hover:bg-[#183B2C] md:self-auto"
            >
              <Download size={17} />
              Export participants
            </button>
          </section>

          {/* Summary cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#E5E9DF] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#879587]">
                  Matching registrations
                </p>
                <div className="rounded-xl bg-[#E8EFE4] p-3 text-[#426B4B]">
                  <Users size={21} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-[#214D3B]">
                {registrations.length}
              </p>

              <p className="mt-1 text-xs text-[#A0AA9D]">
                Participants matching your filters
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E9DF] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#879587]">
                  Your events
                </p>
                <div className="rounded-xl bg-[#E8EFE4] p-3 text-[#426B4B]">
                  <CalendarDays size={21} />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-[#214D3B]">
                {events.length}
              </p>

              <p className="mt-1 text-xs text-[#A0AA9D]">
                Events in your workspace
              </p>
            </div>

            <div className="rounded-2xl border border-[#E5E9DF] bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#879587]">
                  Selected event
                </p>
                <div className="rounded-xl bg-[#E8EFE4] p-3 text-[#426B4B]">
                  <Ticket size={21} />
                </div>
              </div>

              <p className="mt-4 truncate text-lg font-bold text-[#214D3B]">
                {selectedEvent?.title || "All events"}
              </p>

              <p className="mt-1 text-xs text-[#A0AA9D]">
                {selectedEvent ? "Filtered event" : "Showing every event"}
              </p>
            </div>
          </section>

          {/* Filters */}
          <section className="overflow-hidden rounded-2xl border border-[#E5E9DF] bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-[#EDF0E9] px-5 py-4 sm:px-6">
              <SlidersHorizontal size={18} className="text-[#426B4B]" />
              <h2 className="text-sm font-bold text-[#214D3B]">
                Find participants
              </h2>
              <span className="ml-auto text-xs text-[#A0AA9D]">
                Search and filter
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 p-5 sm:p-6 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#718274]">
                  Search
                </label>

                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AA99A]"
                  />

                  <input
                    type="text"
                    placeholder="Name, email or ID..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-xl border border-[#E1E8DD] bg-[#FAFBF7] py-3 pl-10 pr-4 text-sm text-[#294333] outline-none transition placeholder:text-[#A6B0A5] focus:border-[#6D9874] focus:ring-4 focus:ring-[#6D9874]/10"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#718274]">
                  Event
                </label>

                <select
                  value={eventId}
                  onChange={(e) => {
                    setEventId(e.target.value);
                    setTicketCategoryId("");
                  }}
                  className="w-full rounded-xl border border-[#E1E8DD] bg-[#FAFBF7] px-4 py-3 text-sm text-[#294333] outline-none transition focus:border-[#6D9874] focus:ring-4 focus:ring-[#6D9874]/10"
                >
                  <option value="">All events</option>
                  {events.map((event) => (
                    <option key={event._id} value={event._id}>
                      {event.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-[#718274]">
                  Ticket category
                </label>

                <select
                  value={ticketCategoryId}
                  onChange={(e) => setTicketCategoryId(e.target.value)}
                  disabled={!selectedEvent}
                  className="w-full rounded-xl border border-[#E1E8DD] bg-[#FAFBF7] px-4 py-3 text-sm text-[#294333] outline-none transition focus:border-[#6D9874] focus:ring-4 focus:ring-[#6D9874]/10 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">All ticket categories</option>
                  {selectedEvent?.ticketCategories?.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Participant table */}
          <section className="overflow-hidden rounded-2xl border border-[#E5E9DF] bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF0E9] px-5 py-5 sm:px-6">
              <div>
                <h2 className="text-base font-bold text-[#214D3B]">
                  Participant directory
                </h2>
                <p className="mt-1 text-xs text-[#879587]">
                  Registration details and guest information
                </p>
              </div>

              <div className="rounded-full bg-[#E8EFE4] px-3 py-1.5 text-xs font-bold text-[#426B4B]">
                {registrations.length}{" "}
                {registrations.length === 1 ? "guest" : "guests"}
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center px-6 py-16">
                <div className="mb-4 h-9 w-9 animate-spin rounded-full border-[3px] border-[#DCE8D8] border-t-[#426B4B]" />
                <p className="text-sm text-[#879587]">
                  Gathering your participant list...
                </p>
              </div>
            ) : registrations.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8EFE4] text-[#426B4B]">
                  <Users size={26} />
                </div>

                <h3 className="font-semibold text-[#214D3B]">
                  No participants found
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#879587]">
                  Try adjusting your search or filters. New event registrations
                  will appear here.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-left">
                  <thead className="bg-[#F7F8F3]">
                    <tr className="text-[11px] font-bold uppercase tracking-wider text-[#879587]">
                      <th className="px-6 py-4">Participant</th>
                      <th className="px-6 py-4">Registration ID</th>
                      <th className="px-6 py-4">Event</th>
                      <th className="px-6 py-4">Ticket</th>
                      <th className="px-6 py-4">Registered on</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-[#EDF0E9]">
                    {registrations.map((registration) => (
                      <tr
                        key={registration._id}
                        className="transition hover:bg-[#FAFBF7]"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8EFE4] text-sm font-bold text-[#426B4B]">
                              {(registration.participantName || "P")
                                .charAt(0)
                                .toUpperCase()}
                            </div>

                            <div>
                              <p className="text-sm font-semibold text-[#294333]">
                                {registration.participantName || "Participant"}
                              </p>

                              <p className="mt-1 flex items-center gap-1 text-xs text-[#879587]">
                                <Mail size={12} />
                                {registration.participantEmail}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4">
                          <span className="rounded-lg bg-[#F3F5EF] px-2.5 py-1.5 font-mono text-xs text-[#56715B]">
                            {registration.registrationId}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm font-medium text-[#526958]">
                          {registration.event?.title || "Event unavailable"}
                        </td>

                        <td className="px-6 py-4">
                          <span className="inline-flex rounded-full bg-[#F8F0DC] px-3 py-1.5 text-xs font-semibold text-[#92702E]">
                            {registration.ticketCategoryName}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-[#879587]">
                          {new Date(
                            registration.createdAt
                          ).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <footer className="flex flex-wrap items-center justify-between gap-2 pb-4 text-xs text-[#A0AA9D]">
            <p>Made for bringing people together.</p>
            <p className="flex items-center gap-1">
              <Leaf size={13} />
              EventFlow © 2026
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Participants;
