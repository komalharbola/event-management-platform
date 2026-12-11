
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
  Save,
} from "lucide-react";
import api from "../services/api";

const EditEvent = () => {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const formatDateTimeLocal = (dateString) => {
    const date = new Date(dateString);
    const offset = date.getTimezoneOffset() * 60000;

    return new Date(date.getTime() - offset)
      .toISOString()
      .slice(0, 16);
  };

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get("/api/events");

        const event = response.data.events.find(
          (item) => item._id === id
        );

        if (!event) {
          toast.error("Event not found");
          navigate("/dashboard");
          return;
        }

        setFormData({
          title: event.title,
          description: event.description,
          startDate: formatDateTimeLocal(event.startDate),
          endDate: formatDateTimeLocal(event.endDate),
          location: event.location,
          capacity: event.capacity,
          coverImage: event.coverImage || "",
        });
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load event"
        );
        navigate("/dashboard");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, navigate]);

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

    if (
      !Number.isInteger(Number(formData.capacity)) ||
      Number(formData.capacity) < 1
    ) {
      toast.error("Enter a valid capacity");
      return;
    }

    try {
      setSaving(true);

      const response = await api.put(`/api/events/${id}`, {
        ...formData,
        capacity: Number(formData.capacity),
      });

      toast.success(response.data.message);
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update event"
      );
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E1E8DE] bg-[#FCFDFB] px-4 py-3 text-sm text-[#294333] outline-none transition placeholder:text-[#A0AA9E] focus:border-[#426B4B] focus:ring-2 focus:ring-[#426B4B]/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#294333]";

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6EF]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#E1E8DE] border-t-[#214D3B]" />
          <p className="mt-4 text-sm font-medium text-[#718071]">
            Loading event details...
          </p>
        </div>
      </div>
    );
  }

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
            <p className="text-xs text-[#879587]">
              Organizer workspace
            </p>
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
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#718071] transition hover:bg-[#F1F5EF] hover:text-[#214D3B]"
            >
              <PlusCircle size={19} />
              Create Event
            </button>
          </nav>
        </div>

        <div className="border-t border-[#EDF0E9] p-5">
          <div className="rounded-xl bg-[#F7F6EF] p-4">
            <p className="text-sm font-semibold text-[#214D3B]">
              Keep things updated.
            </p>
            <p className="mt-1 text-xs leading-5 text-[#879587]">
              Make sure your event information stays accurate.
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
              Edit Event
            </h2>
          </div>

          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 rounded-xl border border-[#E1E8DE] px-3 py-2 text-sm font-semibold text-[#426B4B] transition hover:bg-[#F1F5EF] sm:px-4"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">
              Back to Dashboard
            </span>
            <span className="sm:hidden">Back</span>
          </button>
        </header>

        <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-10 lg:py-10">

          {/* Page heading */}
          <div className="mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E8EFE4] px-3 py-1.5 text-xs font-semibold text-[#426B4B]">
              <CalendarDays size={14} />
              Update event
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#214D3B] sm:text-3xl">
              Make your event even better.
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#879587]">
              Update your event details below. Your changes will be
              reflected in the event information.
            </p>
          </div>

          {/* Edit form */}
          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-2xl border border-[#E5E9DF] bg-white shadow-[0_8px_30px_rgba(41,67,51,0.04)]"
          >
            <div className="border-b border-[#EDF0E9] px-6 py-5 sm:px-8">
              <h3 className="font-bold text-[#214D3B]">
                Event information
              </h3>
              <p className="mt-1 text-xs text-[#879587]">
                Edit the fields you want to update.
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
                      placeholder="Event title"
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
                      placeholder="Describe your event..."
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
                      placeholder="Event location"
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
                      min="1"
                      value={formData.capacity}
                      onChange={handleChange}
                      required
                      className={inputClass}
                      placeholder="e.g. 200"
                    />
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
                  </div>
                </div>
              </section>
            </div>

            {/* Actions */}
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
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#214D3B] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183D2E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving Changes..." : "Save Changes"}
              </button>
            </div>
          </form>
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
          className="flex flex-col items-center gap-1 text-xs text-[#879587]"
        >
          <PlusCircle size={19} />
          Create
        </button>
      </div>
    </div>
  );
};

export default EditEvent;
