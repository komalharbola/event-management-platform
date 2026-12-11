
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  LayoutDashboard,
  Users,
  PlusCircle,
  ArrowLeft,
  Leaf,
  ClipboardList,
  Trash2,
  Save,
  CheckCircle2,
  ListPlus,
  Settings2,
} from "lucide-react";
import api from "../services/api";

const RegistrationFormBuilder = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get("/api/events");

        const selectedEvent = response.data.events.find(
          (item) => item._id === id
        );

        if (!selectedEvent) {
          toast.error("Event not found");
          navigate("/dashboard");
          return;
        }

        setEvent(selectedEvent);
        setFields(selectedEvent.registrationFields || []);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load event"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id, navigate]);

  const addField = () => {
    setFields((prev) => [
      ...prev,
      {
        label: "",
        fieldType: "text",
        required: false,
        options: [],
      },
    ]);
  };

  const updateField = (index, key, value) => {
    setFields((prev) =>
      prev.map((field, i) =>
        i === index ? { ...field, [key]: value } : field
      )
    );
  };

  const removeField = (index) => {
    setFields((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const cleanedFields = fields.map((field) => ({
        ...field,
        label: field.label.trim(),
        options:
          field.fieldType === "select"
            ? field.options.filter((option) => option.trim())
            : [],
      }));

      await api.put(
        `/api/events/${id}/registration-fields`,
        { registrationFields: cleanedFields }
      );

      toast.success("Registration form saved!");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to save form"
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
            Loading form builder...
          </p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6EF]">
        <div className="rounded-2xl border border-[#E5E9DF] bg-white p-8 text-center shadow-sm">
          <ClipboardList
            size={36}
            className="mx-auto text-[#879587]"
          />
          <h2 className="mt-4 text-lg font-bold text-[#214D3B]">
            Event not found
          </h2>
          <button
            onClick={() => navigate("/dashboard")}
            className="mt-5 rounded-xl bg-[#214D3B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#183D2E]"
          >
            Back to Dashboard
          </button>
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
              Ask the right questions.
            </p>
            <p className="mt-1 text-xs leading-5 text-[#879587]">
              Customize the information you collect from participants.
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
              Organizer Workspace / Form Builder
            </p>
            <h2 className="mt-1 text-lg font-bold text-[#214D3B]">
              Registration Form Builder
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

        <div className="mx-auto max-w-5xl px-5 py-8 pb-28 sm:px-8 lg:px-10 lg:py-10">

          {/* Page heading */}
          <div className="mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E8EFE4] px-3 py-1.5 text-xs font-semibold text-[#426B4B]">
              <ClipboardList size={14} />
              Form customization
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-[#214D3B] sm:text-3xl">
              Build your registration form.
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#879587]">
              Choose what information participants should provide when
              registering for your event.
            </p>
          </div>

          {/* Event information */}
          <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-[#E5E9DF] bg-white p-5 shadow-[0_8px_30px_rgba(41,67,51,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE4] text-[#426B4B]">
                <CalendarDaysIcon />
              </div>
              <div>
                <p className="text-xs font-medium text-[#879587]">
                  Editing registration form for
                </p>
                <h3 className="mt-1 font-bold text-[#214D3B]">
                  {event.title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full bg-[#F1F5EF] px-3 py-1.5 text-xs font-semibold text-[#426B4B] sm:self-center">
              <CheckCircle2 size={14} />
              {fields.length} {fields.length === 1 ? "Question" : "Questions"}
            </div>
          </div>

          {/* Builder card */}
          <div className="overflow-hidden rounded-2xl border border-[#E5E9DF] bg-white shadow-[0_8px_30px_rgba(41,67,51,0.04)]">

            <div className="flex flex-col gap-3 border-b border-[#EDF0E9] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <div className="flex items-center gap-2">
                  <Settings2 size={18} className="text-[#426B4B]" />
                  <h3 className="font-bold text-[#214D3B]">
                    Registration Questions
                  </h3>
                </div>
                <p className="mt-1 text-xs text-[#879587]">
                  Add, edit, or remove questions from your form.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8">

              {fields.length === 0 && (
                <div className="rounded-2xl border border-dashed border-[#DDE5DA] bg-[#FCFDFB] px-5 py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8EFE4] text-[#426B4B]">
                    <ClipboardList size={25} />
                  </div>
                  <h3 className="mt-4 font-bold text-[#214D3B]">
                    No questions yet
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#879587]">
                    Start building your registration form by adding your
                    first question.
                  </p>
                </div>
              )}

              <div className="space-y-5">
                {fields.map((field, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-[#E5E9DF] bg-[#FCFDFB] p-5 transition hover:border-[#C8D7C4] sm:p-6"
                  >
                    {/* Question header */}
                    <div className="mb-5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8EFE4] text-sm font-bold text-[#426B4B]">
                          {String(index + 1).padStart(2, "0")}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-[#214D3B]">
                            Question {index + 1}
                          </h4>
                          <p className="text-xs text-[#A0AA9E]">
                            Customize this field
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeField(index)}
                        className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-[#B45D54] transition hover:bg-[#FAEEEC]"
                      >
                        <Trash2 size={15} />
                        Remove
                      </button>
                    </div>

                    {/* Question label */}
                    <div className="mb-5">
                      <label className={labelClass}>
                        Question label
                      </label>
                      <input
                        type="text"
                        value={field.label}
                        onChange={(e) =>
                          updateField(index, "label", e.target.value)
                        }
                        placeholder="e.g. What is your full name?"
                        className={inputClass}
                      />
                    </div>

                    {/* Field type */}
                    <div className="mb-5">
                      <label className={labelClass}>
                        Response type
                      </label>
                      <select
                        value={field.fieldType}
                        onChange={(e) => {
                          const type = e.target.value;

                          updateField(index, "fieldType", type);
                          updateField(
                            index,
                            "options",
                            type === "select" ? [""] : []
                          );
                        }}
                        className={inputClass}
                      >
                        <option value="text">Short text</option>
                        <option value="email">Email address</option>
                        <option value="number">Number</option>
                        <option value="select">Dropdown selection</option>
                        <option value="checkbox">Checkbox</option>
                        <option value="textarea">Long answer</option>
                      </select>
                    </div>

                    {/* Dropdown options */}
                    {field.fieldType === "select" && (
                      <div className="mb-5">
                        <label className={labelClass}>
                          Dropdown options
                        </label>
                        <textarea
                          value={field.options.join("\n")}
                          onChange={(e) =>
                            updateField(
                              index,
                              "options",
                              e.target.value.split("\n")
                            )
                          }
                          placeholder={"Beginner\nIntermediate\nAdvanced"}
                          className={`${inputClass} resize-y`}
                          rows={4}
                        />
                        <p className="mt-2 text-xs text-[#879587]">
                          Enter one option per line.
                        </p>
                      </div>
                    )}

                    {/* Required toggle */}
                    <div className="flex items-center justify-between rounded-xl border border-[#E5E9DF] bg-white px-4 py-3">
                      <div>
                        <p className="text-sm font-semibold text-[#294333]">
                          Required question
                        </p>
                        <p className="mt-1 text-xs text-[#879587]">
                          Participants must answer this question.
                        </p>
                      </div>

                      <label className="relative inline-flex cursor-pointer items-center">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) =>
                            updateField(
                              index,
                              "required",
                              e.target.checked
                            )
                          }
                          className="peer sr-only"
                        />
                        <div className="h-6 w-11 rounded-full bg-[#DDE5DA] transition peer-checked:bg-[#426B4B] peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#426B4B]/15 after:absolute after:left-[3px] after:top-[3px] after:h-[18px] after:w-[18px] after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:after:translate-x-5" />
                      </label>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add question */}
              <button
                type="button"
                onClick={addField}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#B9CCB5] bg-[#F7FAF5] px-5 py-4 text-sm font-semibold text-[#426B4B] transition hover:border-[#426B4B] hover:bg-[#E8EFE4]"
              >
                <ListPlus size={19} />
                Add Another Question
              </button>
            </div>

            {/* Save actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-[#EDF0E9] bg-[#FCFDFB] px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <p className="text-xs text-[#879587]">
                Remember to save your changes.
              </p>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#214D3B] px-7 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183D2E] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving Form..." : "Save Registration Form"}
              </button>
            </div>
          </div>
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

const CalendarDaysIcon = () => (
  <ClipboardList size={21} />
);

export default RegistrationFormBuilder;
