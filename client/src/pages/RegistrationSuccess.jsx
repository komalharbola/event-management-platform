
import { useLocation, useNavigate } from "react-router-dom";
import {
  Check,
  CalendarCheck,
  Copy,
  ArrowUpRight,
  Leaf,
  Mail,
  Ticket,
  UserRound,
  CheckCircle2,
} from "lucide-react";
import toast from "react-hot-toast";

const RegistrationSuccess = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state?.registration) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6EF] px-5">
        <div className="w-full max-w-md rounded-3xl border border-[#E5E8DE] bg-white p-9 text-center shadow-sm">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFE4] text-[#426B4B]">
            <Leaf size={30} />
          </div>

          <h1 className="text-2xl font-bold text-[#214D3B]">
            Registration details unavailable
          </h1>

          <p className="mt-3 text-sm leading-6 text-[#879587]">
            Your confirmation details aren't available on this page.
            If you have already registered, check your email for the
            confirmation message.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-7 w-full rounded-xl bg-[#214D3B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#173C2C]"
          >
            Go to homepage
          </button>
        </div>
      </div>
    );
  }

  const { registration, eventTitle } = state;

  const copyRegistrationId = async () => {
    try {
      await navigator.clipboard.writeText(registration.registrationId);
      toast.success("Registration ID copied!");
    } catch {
      toast.error("Unable to copy registration ID");
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6EF] text-[#294333]">
      {/* Header */}
      <header className="border-b border-[#E6E9DF] bg-[#FBFAF5]">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#214D3B] text-white">
              <Leaf size={21} />
            </div>

            <div>
              <p className="text-lg font-bold text-[#214D3B]">
                EventFlow
              </p>
              <p className="text-[10px] font-medium uppercase tracking-[2px] text-[#829184]">
                Gather. Create. Celebrate.
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex min-h-[calc(100vh-150px)] items-center justify-center px-5 py-12">
        <div className="w-full max-w-xl">
          {/* Success icon */}
          <div className="mb-7 text-center">
            <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#E5EFE1]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#214D3B] text-white shadow-lg shadow-[#214D3B]/20">
                <Check size={34} strokeWidth={3} />
              </div>

              <span className="absolute -right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full border-4 border-[#F7F6EF] bg-[#D9B96E] text-white">
                <Check size={15} />
              </span>
            </div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#E7EEE3] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#426B4B]">
              <CheckCircle2 size={15} />
              Registration confirmed
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-[#214D3B] sm:text-4xl">
              You're on the list!
            </h1>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#879587]">
              We're so glad you're joining us. Your place has been
              reserved successfully.
            </p>
          </div>

          {/* Confirmation card */}
          <div className="overflow-hidden rounded-3xl border border-[#E5E8DE] bg-white shadow-sm">
            <div className="bg-[#214D3B] px-7 py-7 text-white sm:px-9">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#C6D8BE]">
                <CalendarCheck size={16} />
                Your event
              </div>

              <h2 className="mt-3 text-2xl font-bold leading-snug">
                {eventTitle || "Your upcoming event"}
              </h2>

              <p className="mt-2 text-sm text-[#D5E2D0]">
                Keep your registration ID handy for reference.
              </p>
            </div>

            <div className="p-7 sm:p-9">
              {/* Registration ID */}
              <div className="rounded-2xl border border-dashed border-[#A9BFA6] bg-[#F1F5ED] p-5 text-center">
                <p className="text-xs font-bold uppercase tracking-[1.5px] text-[#789078]">
                  Your registration ID
                </p>

                <p className="mt-3 break-all text-2xl font-bold tracking-wide text-[#214D3B] sm:text-3xl">
                  {registration.registrationId}
                </p>

                <button
                  onClick={copyRegistrationId}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#426B4B] shadow-sm transition hover:bg-[#E8EFE4]"
                >
                  <Copy size={14} />
                  Copy ID
                </button>
              </div>

              {/* Participant details */}
              <div className="mt-8">
                <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-[#8A9A87]">
                  Registration details
                </h3>

                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8EFE4] text-[#426B4B]">
                      <UserRound size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-[#97A195]">
                        Participant
                      </p>
                      <p className="mt-1 break-words text-sm font-semibold text-[#294333]">
                        {registration.participantName || "Participant"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EDDF] text-[#92763B]">
                      <Mail size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-[#97A195]">
                        Email address
                      </p>
                      <p className="mt-1 break-all text-sm font-semibold text-[#294333]">
                        {registration.participantEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0ED] text-[#557568]">
                      <Ticket size={19} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-[#97A195]">
                        Ticket category
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#294333]">
                        {registration.ticketCategoryName}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Email reminder */}
              <div className="mt-8 flex items-start gap-3 rounded-xl bg-[#F7F8F3] p-4">
                <Mail
                  size={18}
                  className="mt-0.5 shrink-0 text-[#66876A]"
                />
                <p className="text-xs leading-6 text-[#7D8D7D]">
                  A confirmation email has been sent to your registered
                  email address. Please check your inbox.
                </p>
              </div>

              <button
                onClick={() => navigate("/")}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#214D3B] px-6 py-4 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#173C2C]"
              >
                Back to homepage
                <ArrowUpRight size={17} />
              </button>
            </div>
          </div>

          <p className="mt-7 text-center text-xs text-[#9AA497]">
            Thank you for being part of the experience.
          </p>
        </div>
      </main>

      <footer className="border-t border-[#E5E8DD] bg-[#FBFAF5] px-5 py-6 text-center">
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

export default RegistrationSuccess;
