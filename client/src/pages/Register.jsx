
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Leaf,
  Building2,
  Mail,
  Phone,
  Lock,
  FileText,
  Image,
  ArrowRight,
  UserPlus,
} from "lucide-react";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    description: "",
    logo: "",
  });

  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await register(formData);
      toast.success("Registration successful!");
      navigate("/dashboard");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E1E8DE] bg-[#FCFDFB] py-3 pl-11 pr-4 text-sm text-[#294333] outline-none transition placeholder:text-[#A0AA9E] focus:border-[#426B4B] focus:ring-2 focus:ring-[#426B4B]/10";

  const fields = [
    {
      name: "name",
      label: "Organization name",
      placeholder: "Your organization name",
      type: "text",
      icon: Building2,
      required: true,
      autoComplete: "organization",
    },
    {
      name: "email",
      label: "Email address",
      placeholder: "you@example.com",
      type: "email",
      icon: Mail,
      required: true,
      autoComplete: "email",
    },
    {
      name: "phone",
      label: "Phone number",
      placeholder: "Your contact number",
      type: "tel",
      icon: Phone,
      required: true,
      autoComplete: "tel",
    },
    {
      name: "password",
      label: "Password",
      placeholder: "Minimum 8 characters",
      type: "password",
      icon: Lock,
      required: true,
      autoComplete: "new-password",
    },
    {
      name: "logo",
      label: "Organization logo URL",
      placeholder: "https://example.com/logo.png",
      type: "url",
      icon: Image,
      required: false,
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#F7F6EF]">

      {/* Branding panel */}
      <div className="relative hidden w-[42%] flex-col justify-between overflow-hidden bg-[#214D3B] p-12 text-white lg:flex">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-40 -left-32 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[#426B4B]/40 blur-3xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <Leaf size={23} />
          </div>
          <span className="text-2xl font-bold tracking-tight">
            EventFlow
          </span>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium text-[#E6EEDF]">
            <UserPlus size={15} />
            Join the community
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Create experiences worth remembering.
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-[#D1DFD2]">
            Set up your organization and start creating events,
            connecting with participants, and building your community.
          </p>
        </div>

        <p className="relative z-10 text-xs text-[#C0D1C2]">
          © 2026 EventFlow. All rights reserved.
        </p>
      </div>

      {/* Registration form */}
      <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-xl">

          <div className="mb-8 text-center lg:hidden">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#214D3B] text-white">
              <Leaf size={24} />
            </div>
            <h1 className="mt-3 text-2xl font-bold text-[#214D3B]">
              EventFlow
            </h1>
          </div>

          <div className="mb-7">
            <div className="mb-3 inline-flex items-center rounded-full bg-[#E8EFE4] px-3 py-1.5 text-xs font-semibold text-[#426B4B]">
              Get started
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-[#214D3B]">
              Create your account
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#879587]">
              Register your organization to start managing events.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-[#E5E9DF] bg-white p-6 shadow-[0_8px_30px_rgba(41,67,51,0.04)] sm:p-8"
          >
            {fields.map((field) => {
              const Icon = field.icon;

              return (
                <div key={field.name}>
                  <label className="mb-2 block text-sm font-semibold text-[#294333]">
                    {field.label}
                    {!field.required && (
                      <span className="ml-2 font-normal text-[#A0AA9E]">
                        (Optional)
                      </span>
                    )}
                  </label>

                  <div className="relative">
                    <Icon
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#879587]"
                    />

                    <input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      placeholder={field.placeholder}
                      required={field.required}
                      minLength={
                        field.name === "password" ? 8 : undefined
                      }
                      autoComplete={field.autoComplete}
                      className={inputClass}
                    />
                  </div>
                </div>
              );
            })}

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#294333]">
                Organization description
                <span className="ml-2 font-normal text-[#A0AA9E]">
                  (Optional)
                </span>
              </label>

              <div className="relative">
                <FileText
                  size={18}
                  className="absolute left-4 top-4 text-[#879587]"
                />

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell us about your organization..."
                  rows={3}
                  className={`${inputClass} resize-y pl-11`}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#214D3B] py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#183D2E] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Organization Account"}
              {!loading && <ArrowRight size={17} />}
            </button>

            <p className="pt-2 text-center text-sm text-[#718071]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#426B4B] hover:text-[#214D3B]"
              >
                Sign in
              </Link>
            </p>
          </form>

          <p className="mt-6 text-center text-xs text-[#A0AA9E]">
            By registering, you can start managing your events through EventFlow.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
