
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Leaf,
  MapPin,
  Ticket,
  UserRound,
} from "lucide-react";
import api from "../services/api";

const EventRegistration = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [ticketCategoryId, setTicketCategoryId] = useState("");
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/api/events/public/${slug}`);
        const eventData = response.data.event;

        setEvent(eventData);

        if (eventData.ticketCategories?.length > 0) {
          setTicketCategoryId(eventData.ticketCategories[0]._id);
        }

        const initialAnswers = {};

        eventData.registrationFields?.forEach((field) => {
          initialAnswers[field.label] =
            field.fieldType === "checkbox" ? false : "";
        });

        setAnswers(initialAnswers);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load event"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [slug]);

  const handleAnswerChange = (label, value) => {
    setAnswers((prev) => ({
      ...prev,
      [label]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!ticketCategoryId) {
      toast.error("Please select a ticket category");
      return;
    }

    try {
      setSubmitting(true);

      const formattedAnswers = (event.registrationFields || []).map(
        (field) => ({
          fieldLabel: field.label,
          value:
            field.fieldType === "number" && answers[field.label] !== ""
              ? Number(answers[field.label])
              : answers[field.label],
        })
      );

      const response = await api.post(`/api/registrations/${slug}`, {
        ticketCategoryId,
        answers: formattedAnswers,
      });

      toast.success("Registration successful!");

      navigate("/registration-success", {
        state: {
          registration: response.data.registration,
          eventTitle: event.title,
        },
      });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6EF]">
        <div className="mb-4 h-10 w-10 animate-spin rounded-full border-[3px] border-[#DCE8D8] border-t-[#214D3B]" />
        <p className="text-sm text-[#829084]">
          Getting your registration ready...
        </p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6EF] px-5 text-center">
        <Leaf size={36} className="mb-4 text-[#426B4B]" />
        <h1 className="text-2xl font-bold text-[#214D3B]">
          Event not found
        </h1>
        <button
          onClick={() => navigate("/")}
          className="mt-6 rounded-xl bg-[#214D3B] px-6 py-3 text-sm font-semibold text-white"
        >
          Back home
        </button>
      </div>
    );
  }

  if (!event.ticketCategories?.length) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6EF] px-5 text-center">
        <Ticket size={36} className="mb-4 text-[#426B4B]" />
        <h1 className="text-2xl font-bold text-[#214D3B]">
          Registration unavailable
        </h1>
        <p className="mt-2 text-sm text-[#829084]">
          This event has no available ticket categories.
        </p>
        <button
          onClick={() => navigate(`/events/${slug}`)}
          className="mt-6 rounded-xl bg-[#214D3B] px-6 py-3 text-sm font-semibold text-white"
        >
          Back to event
        </button>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#E2E7DC] bg-[#FBFCF8] px-4 py-3 text-sm text-[#294333] outline-none transition placeholder:text-[#A5AFA3] focus:border-[#668A68] focus:ring-4 focus:ring-[#668A68]/10";

  return (
    <div className="min-h-screen bg-[#F7F6EF] text-[#294333]">
      {/* Header */}
      <header className="border-b border-[#E6E9DF] bg-[#FBFAF5]">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#214D3B] text-white">
              <Leaf size={21} />
            </div>
            <div className="text-left">
              <p className="text-lg font-bold text-[#214D3B]">
                EventFlow
              </p>
              <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#829184]">
                Gather. Create. Celebrate.
              </p>
            </div>
          </button>

          <button
            onClick={() => navigate(`/events/${slug}`)}
            className="flex items-center gap-2 text-sm font-medium text-[#66806A] transition hover:text-[#214D3B]"
          >
            <ArrowLeft size={16} />
            Back to event
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-9 sm:px-8 sm:py-14">
        {/* Page introduction */}
        <div className="mb-9">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#E7EEE3] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#426B4B]">
            <CheckCircle2 size={15} />
            You're almost there
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[#214D3B] sm:text-4xl">
            Save your spot.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#849184] sm:text-base">
            A few details and you're in. Complete your registration
            below and get ready for a wonderful experience.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[1fr_340px]">
          {/* Registration form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-7"
          >
            {/* Ticket selection */}
            <section className="rounded-3xl border border-[#E5E8DE] bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EFE4] text-[#426B4B]">
                  <Ticket size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#294333]">
                    Choose your ticket
                  </h2>
                  <p className="mt-1 text-xs text-[#97A195]">
                    Select the experience you'd like to join.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {event.ticketCategories.map((category) => {
                  const selected = ticketCategoryId === category._id;

                  return (
                    <label
                      key={category._id}
                      className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 transition ${
                        selected
                          ? "border-[#668A68] bg-[#F0F5EC] ring-2 ring-[#668A68]/10"
                          : "border-[#E7EAE2] bg-[#FCFCF9] hover:border-[#B8CBB3]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="ticketCategory"
                        value={category._id}
                        checked={selected}
                        onChange={() => setTicketCategoryId(category._id)}
                        className="mt-1 h-4 w-4 accent-[#326447]"
                      />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-bold text-[#294333]">
                            {category.name}
                          </p>
                          <span className="rounded-full bg-[#E4EFE1] px-3 py-1 text-xs font-bold text-[#426B4B]">
                            Free
                          </span>
                        </div>

                        {category.description && (
                          <p className="mt-2 text-sm leading-6 text-[#879587]">
                            {category.description}
                          </p>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>

            {/* Personal details */}
            <section className="rounded-3xl border border-[#E5E8DE] bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-7 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EDDF] text-[#92763B]">
                  <UserRound size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#294333]">
                    Your details
                  </h2>
                  <p className="mt-1 text-xs text-[#97A195]">
                    Tell us a little about yourself.
                  </p>
                </div>
              </div>

              {(event.registrationFields || []).length === 0 ? (
                <p className="rounded-xl bg-[#F7F8F3] p-4 text-sm text-[#849184]">
                  No additional information is required.
                </p>
              ) : (
                <div className="space-y-6">
                  {event.registrationFields.map((field, index) => (
                    <div key={`${field.label}-${index}`}>
                      <label className="mb-2 block text-sm font-semibold text-[#405C46]">
                        {field.label}
                        {field.required && (
                          <span className="ml-1 text-[#B76D55]">*</span>
                        )}
                      </label>

                      {field.fieldType === "textarea" ? (
                        <textarea
                          value={answers[field.label] ?? ""}
                          onChange={(e) =>
                            handleAnswerChange(field.label, e.target.value)
                          }
                          required={field.required}
                          rows={4}
                          placeholder="Write your answer..."
                          className={`${inputClass} resize-y`}
                        />
                      ) : field.fieldType === "select" ? (
                        <select
                          value={answers[field.label] ?? ""}
                          onChange={(e) =>
                            handleAnswerChange(field.label, e.target.value)
                          }
                          required={field.required}
                          className={inputClass}
                        >
                          <option value="">Choose an option</option>
                          {field.options?.map((option, i) => (
                            <option key={i} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      ) : field.fieldType === "checkbox" ? (
                        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#E7EAE2] bg-[#FBFCF8] p-4">
                          <input
                            type="checkbox"
                            checked={Boolean(answers[field.label])}
                            onChange={(e) =>
                              handleAnswerChange(field.label, e.target.checked)
                            }
                            className="h-4 w-4 accent-[#326447]"
                          />
                          <span className="text-sm text-[#647968]">
                            Yes
                          </span>
                        </label>
                      ) : (
                        <input
                          type={field.fieldType}
                          value={answers[field.label] ?? ""}
                          onChange={(e) =>
                            handleAnswerChange(field.label, e.target.value)
                          }
                          required={field.required}
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                          className={inputClass}
                        />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Submit */}
            <div className="rounded-3xl border border-[#E5E8DE] bg-[#EDF1E8] p-6 sm:p-8">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[#527B56]"
                />
                <p className="text-xs leading-6 text-[#70836F]">
                  Your registration is free. Once submitted, your
                  registration details will be saved and a confirmation
                  will be sent to your email.
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#214D3B] px-6 py-4 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#173C2C] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  "Completing registration..."
                ) : (
                  <>
                    Complete my registration
                    <ArrowUpRight size={18} />
                  </>
                )}
              </button>

              <p className="mt-4 text-center text-[11px] text-[#91A091]">
                No payment required · Registration is completely free
              </p>
            </div>
          </form>

          {/* Event summary sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-7">
            <div className="overflow-hidden rounded-3xl border border-[#E5E8DE] bg-white shadow-sm">
              {event.coverImage ? (
                <img
                  src={event.coverImage}
                  alt={event.title}
                  className="h-48 w-full object-cover"
                />
              ) : (
                <div className="flex h-40 items-center justify-center bg-gradient-to-br from-[#214D3B] to-[#78966D] text-white">
                  <Leaf size={55} strokeWidth={1} />
                </div>
              )}

              <div className="p-6">
                <p className="text-[11px] font-bold uppercase tracking-[2px] text-[#82977E]">
                  Your event
                </p>
                <h2 className="mt-2 text-xl font-bold leading-snug text-[#214D3B]">
                  {event.title}
                </h2>

                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      size={18}
                      className="mt-0.5 shrink-0 text-[#78916F]"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#526B57]">
                        Event date
                      </p>
                      <p className="mt-1 text-sm text-[#879587]">
                        {formatDate(event.startDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock3
                      size={18}
                      className="mt-0.5 shrink-0 text-[#78916F]"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#526B57]">
                        Starts at
                      </p>
                      <p className="mt-1 text-sm text-[#879587]">
                        {new Date(event.startDate).toLocaleTimeString(
                          "en-IN",
                          { hour: "numeric", minute: "2-digit" }
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      size={18}
                      className="mt-0.5 shrink-0 text-[#78916F]"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#526B57]">
                        Location
                      </p>
                      <p className="mt-1 text-sm text-[#879587]">
                        {event.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#EDF0E9] pt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#829184]">
                      Registration fee
                    </span>
                    <span className="text-lg font-bold text-[#426B4B]">
                      FREE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#E8EFE4] p-5">
              <div className="flex items-center gap-2 text-[#426B4B]">
                <Leaf size={17} />
                <p className="text-sm font-bold">
                  A little note
                </p>
              </div>
              <p className="mt-2 text-xs leading-6 text-[#788B77]">
                We're happy you're joining us. Please make sure your
                details are correct before completing your registration.
              </p>
            </div>
          </aside>
        </div>
      </main>

      <footer className="border-t border-[#E5E8DD] bg-[#FBFAF5] px-5 py-7 text-center">
        <p className="flex items-center justify-center gap-2 text-sm font-semibold text-[#55705A]">
          <Leaf size={16} />
          EventFlow
        </p>
        <p className="mt-2 text-xs text-[#9AA497]">
          Gather. Create. Celebrate. © 2026
        </p>
      </footer>
    </div>
  );
};

export default EventRegistration;
