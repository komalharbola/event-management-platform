
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  LayoutDashboard,
  Users,
  PlusCircle,
  CalendarDays,
  MapPin,
  Image,
  ArrowLeft,
  Leaf,
  Ticket,
  Clock3,
} from "lucide-react";
import api from "../services/api";

const CreateEvent = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: "",
    endDate: "",
    location: "",
    capacity: "",
    coverImage: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (new Date(formData.endDate) <= new Date(formData.startDate)) {
      toast.error("End date must be after start date");
      return;
    }

    if (Number(formData.capacity) < 1) {
      toast.error("Capacity must be at least 1");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/api/events", {
        ...formData,
        capacity: Number(formData.capacity),
      });

      toast.success(response.data.message);
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to create event"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E1E8DE] bg-[#FCFDFB] px-4 py-3 text-sm text-[#294333] outline-none transition placeholder:text-[#A0AA9E] focus:border-[#426B4B] focus:ring-2 focus:ring-[#426B4B]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#294333]";

  return (
    <div className="min-h-screen bg-[#F7F6EF] text-[#294333]">

      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#E5E9DF] bg-white lg:flex">
        <div className="flex h-20 items-center gap-3 border-b border-[#EDF0E9] px-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#214D3B] text-white">
            <Leaf size={21} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#214D3B]">
              EventFlow
            </h1>
            <p className="text-xs text-[#879587]">Organizer workspace</p>
          </div>
        </div>

        <div className="flex-1 px-4 py-7">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A0AA9E]">
            Workspace
          </p>

          <nav className="space-y-2">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#718071] transition hover:bg-[#F1F5EF] hover:text-[#214D3B]"
            >
              <LayoutDashboard size={19} />
              Dashboard
            </button>

            <button
              onClick={() => navigate("/participants")}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#718071] transition hover:bg-[#F1F5EF] hover:text-[#214D3B]"
            >
              <Users size={19} />
              Participants
            </button>

            <button
              onClick={() => navigate("/create-event")}
              className="flex w-full items-center gap-3 rounded-xl bg-[#E8EFE4] px-4 py-3 text-sm font-semibold text-[#214D3B]"
            >
              <PlusCircle size={19} />
              Create Event
            </button>
          </nav>
        </div>

        <div className="border-t border-[#EDF0E9] p-5">
          <div className="rounded-xl bg-[#F7F6EF] p-4">
            <p className="text-sm font-semibold text-[#214D3B]">
              Make it memorable.
            </p>
            <p className="mt-1 text-xs leading-5 text-[#879587]">
              Create experiences people love to attend.
            </p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="min-h-screen lg:ml-64">

        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-[#E5E9DF] bg-white/90 px-5 backdrop-blur-md sm:px-8 lg:px-10">
          <div>
            <p className="text-xs font-medium text-[#879587]">
              Organizer Workspace / Events
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#214D3B]">
              Create Event
            </h2>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 rounded-xl border border-[#E1E8DE] px-3 py-2 text-sm font-semibold text-[#426B4B] transition hover:bg-[#F1F5EF] sm:px-4"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Back to Dashboard</span>
            <span className="sm:hidden">Back</span>
          </button>
        </header>

        <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

          {/* Page heading */}
          <div className="mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E8EFE4] px-3 py-1.5 text-xs font-semibold text-[#426B4B]">
              <CalendarDays size={14} />
              New event
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#214D3B] sm:text-3xl">
              Bring your next event to life.
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#879587]">
              Add the essential details below. You can customize your
              registration form and publish your event after creating it.
            </p>
          </div>

          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-[#E5E9DF] bg-white shadow-[0_8px_30px_rgba(41,67,51,0.04)]"
          >
            <div className="border-b border-[#EDF0E9] px-6 py-5 sm:px-8">
              <h3 className="font-bold text-[#214D3B]">
                Event information
              </h3>
              <p className="mt-1 text-xs text-[#879587]">
                Fields marked with * are required.
              </p>
            </div>

            <div className="space-y-7 p-6 sm:p-8">

              {/* Basic details */}
              <section>
                <div className="mb-5 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EFE4] text-[#426B4B]">
                    <Ticket size={17} />
                  </div>
                  <h4 className="text-sm font-bold text-[#294333]">
                    Basic details
                  </h4>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className={labelClass}>
                      Event title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="e.g. Tech Conference 2027"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      Event description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      required
                      rows={5}
                      className={`${inputClass} resize-y`}
                      placeholder="Tell people what your event is about..."
                    />
                  </div>
                </div>
              </section>

              <div className="border-t border-[#EDF0E9]" />

              {/* Date and location */}
              <section>
                <div className="mb-5 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EFE4] text-[#426B4B]">
                    <Clock3 size={17} />
                  </div>
                  <h4 className="text-sm font-bold text-[#294333]">
                    Date and location
                  </h4>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className={labelClass}>
                      Start date and time *
                    </label>
                    <input
                      type="datetime-local"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>
                      End date and time *
                    </label>
                    <input
                      type="datetime-local"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className={labelClass}>
                      <span className="inline-flex items-center gap-2">
                        <MapPin size={15} />
                        Event location *
                      </span>
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="e.g. New Delhi, India"
                    />
                  </div>
                </div>
              </section>

              <div className="border-t border-[#EDF0E9]" />

              {/* Capacity and image */}
              <section>
                <div className="mb-5 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F0DF] text-[#A58B43]">
                    <Image size={17} />
                  </div>
                  <h4 className="text-sm font-bold text-[#294333]">
                    Capacity and appearance
                  </h4>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className={labelClass}>
                      Maximum capacity *
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      required
                      min="1"
                      className={inputClass}
                      placeholder="e.g. 200"
                    />
                    <p className="mt-2 text-xs text-[#879587]">
                      Maximum number of participants your event can accommodate.
                    </p>
                  </div>

                  <div>
                    <label className={labelClass}>
                      Cover image URL
                      <span className="ml-2 font-normal text-[#A0AA9E]">
                        (Optional)
                      </span>
                    </label>
                    <input
                      type="url"
                      name="coverImage"
                      value={formData.coverImage}
                      onChange={handleChange}
                      className={inputClass}
                      placeholder="https://example.com/event-image.jpg"
                    />
                    <p className="mt-2 text-xs text-[#879587]">
                      Add an image URL to make your public event page more attractive.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            {/* Form actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-[#EDF0E9] bg-[#FCFDFB] px-6 py-5 sm:flex-row sm:justify-end sm:px-8">
              <button
                type="button"
                onClick={() => navigate("/dashboard")}
                className="rounded-xl border border-[#DDE5DA] px-6 py-3 text-sm font-semibold text-[#426B4B] transition hover:bg-[#F1F5EF]"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#214D3B] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183D2E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <PlusCircle size={17} />
                {loading ? "Creating Event..." : "Create Event"}
              </button>
            </div>
          </form>

          <p className="mt-5 text-center text-xs text-[#A0AA9E]">
            Your event will be saved as a draft. You can publish it from your dashboard.
          </p>
        </div>
      </main>

      {/* Mobile navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex justify-around border-t border-[#E5E9DF] bg-white px-2 py-3 lg:hidden">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex flex-col items-center gap-1 text-xs text-[#879587]"
        >
          <LayoutDashboard size={19} />
          Dashboard
        </button>

        <button
          onClick={() => navigate("/participants")}
          className="flex flex-col items-center gap-1 text-xs text-[#879587]"
        >
          <Users size={19} />
          Participants
        </button>

        <button
          onClick={() => navigate("/create-event")}
          className="flex flex-col items-center gap-1 text-xs font-semibold text-[#214D3B]"
        >
          <PlusCircle size={19} />
          Create
        </button>
      </div>
    </div>
  );
};

export default CreateEvent;
