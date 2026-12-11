
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Ticket,
  Leaf,
  Sparkles,
  Users,
  CheckCircle2,
} from "lucide-react";
import api from "../services/api";

const PublicEvent = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/api/events/public/${slug}`);
        setEvent(response.data.event);
      } catch (error) {
        toast.error(error.response?.data?.message || "Event not found");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [slug]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const formatTime = (date) =>
    new Date(date).toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });

  const register = () => navigate(`/events/${slug}/register`);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6EF]">
        <div className="h-11 w-11 animate-spin rounded-full border-[3px] border-[#DCE8D8] border-t-[#214D3B]" />
        <p className="mt-5 text-sm font-medium text-[#829084]">
          Preparing your experience...
        </p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6EF] px-6 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFE4] text-[#426B4B]">
          <Leaf size={30} />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-[#214D3B]">
          Event not found
        </h1>

        <p className="mt-3 max-w-sm text-sm leading-7 text-[#879587]">
          This event may have been unpublished or removed.
          Let's get you back to discovering something wonderful.
        </p>

        <button
          onClick={() => navigate("/")}
          className="mt-7 rounded-xl bg-[#214D3B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#173C2C]"
        >
          Go back home
        </button>
      </div>
    );
  }

  const details = [
    {
      icon: CalendarDays,
      label: "Event date",
      value: formatDate(event.startDate),
      extra: formatTime(event.startDate),
    },
    {
      icon: Clock3,
      label: "Ends on",
      value: formatDate(event.endDate),
      extra: formatTime(event.endDate),
    },
    {
      icon: MapPin,
      label: "Location",
      value: event.location,
      extra: "Event venue",
    },
    {
      icon: Users,
      label: "Capacity",
      value: `${event.capacity} guests`,
      extra: "Limited availability",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F6EF] text-[#294333]">

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-[#E6E9DF] bg-[#FBFAF5]/95 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">

          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#214D3B] text-white">
              <Leaf size={21} />
            </div>

            <div className="text-left">
              <p className="text-lg font-bold tracking-tight text-[#214D3B]">
                EventFlow
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#829184]">
                Gather. Create. Celebrate.
              </p>
            </div>
          </button>

          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E1E7DC] bg-white px-4 py-2.5 text-sm font-semibold text-[#55705A] transition hover:border-[#214D3B] hover:text-[#214D3B]"
          >
            <ArrowLeft size={16} />
            Explore
          </button>
        </div>
      </header>

      <main>

        {/* Hero */}
        <section className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-10">
          <div className="relative flex min-h-[430px] items-end overflow-hidden rounded-[28px] bg-[#214D3B] shadow-xl shadow-[#294333]/10 sm:min-h-[550px]">

            {event.coverImage ? (
              <>
                <img
                  src={event.coverImage}
                  alt={event.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#142D23]/95 via-[#142D23]/45 to-black/10" />
              </>
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-[#214D3B] via-[#38664A] to-[#76966A]" />
                <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full border-[50px] border-white/10" />
                <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full border-[50px] border-white/10" />
                <Leaf
                  size={260}
                  strokeWidth={0.5}
                  className="absolute bottom-8 right-8 rotate-[-25deg] text-white/10"
                />
              </>
            )}

            <div className="relative z-10 w-full p-7 sm:p-12 lg:p-16">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur-md">
                <Sparkles size={14} />
                You're invited
              </div>

              <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                {event.title}
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
                {event.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={register}
                  className="inline-flex items-center gap-3 rounded-xl bg-[#F7F6EF] px-7 py-4 text-sm font-bold text-[#214D3B] shadow-lg transition hover:-translate-y-1 hover:bg-white"
                >
                  Register for free
                  <ArrowUpRight size={18} />
                </button>

                <span className="text-xs font-medium text-white/80">
                  No payment required
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Event details */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">

          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[2px] text-[#799079]">
              Event information
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#214D3B] sm:text-3xl">
              Everything you need to know.
            </h2>

            <p className="mt-2 text-sm text-[#879587]">
              Plan your visit with these important details.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#E6E9DF] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#294333]/5"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8EFE4] text-[#426B4B]">
                    <Icon size={22} />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wide text-[#91A092]">
                    {item.label}
                  </p>

                  <p className="mt-2 break-words text-base font-bold text-[#294333]">
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs text-[#9AA497]">
                    {item.extra}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Ticket categories */}
        {event.ticketCategories?.length > 0 && (
          <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-8">

            <div className="rounded-[28px] border border-[#E4E8DD] bg-[#EDF1E8] p-7 sm:p-10">

              <div className="mb-8">
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#71896F]">
                  Registration options
                </p>

                <h2 className="mt-2 text-2xl font-bold text-[#214D3B] sm:text-3xl">
                  Choose your experience.
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {event.ticketCategories.map((category) => (
                  <div
                    key={category._id}
                    className="rounded-2xl border border-[#E0E6D9] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#294333]/5"
                  >
                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EFE4] text-[#426B4B]">
                          <Ticket size={21} />
                        </div>

                        <h3 className="text-lg font-bold text-[#294333]">
                          {category.name}
                        </h3>
                      </div>

                      <span className="rounded-full bg-[#E8EFE4] px-4 py-1.5 text-xs font-bold text-[#426B4B]">
                        Free
                      </span>
                    </div>

                    {category.description && (
                      <p className="mt-4 text-sm leading-7 text-[#879587]">
                        {category.description}
                      </p>
                    )}

                    <div className="mt-5 flex items-center gap-2 border-t border-[#EEF0E9] pt-4 text-xs font-medium text-[#66806A]">
                      <CheckCircle2 size={15} />
                      Free registration included
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="relative overflow-hidden rounded-[28px] bg-[#214D3B] px-7 py-14 text-center sm:px-12 sm:py-16">

            <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border-[35px] border-white/[0.07]" />
            <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full border-[35px] border-white/[0.07]" />

            <div className="relative z-10 mx-auto max-w-2xl">

              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#DDE9D5]">
                <Sparkles size={25} />
              </div>

              <p className="text-xs font-bold uppercase tracking-[2px] text-[#C6D8BE]">
                We'd love to have you
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Be part of something special.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#D5E2D0]">
                Join us for {event.title}. Save your place and get ready
                for a wonderful experience.
              </p>

              <button
                onClick={register}
                className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#F7F6EF] px-8 py-4 text-sm font-bold text-[#214D3B] transition hover:-translate-y-1 hover:bg-white"
              >
                Get your free spot
                <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E8DD] bg-[#FBFAF5] px-5 py-8 text-center">
        <p className="flex items-center justify-center gap-2 text-sm font-bold text-[#55705A]">
          <Leaf size={17} />
          EventFlow
        </p>

        <p className="mt-2 text-xs text-[#9AA497]">
          Gather. Create. Celebrate. © 2026
        </p>
      </footer>
    </div>
  );
};

export default PublicEvent;
