import React, { useEffect, useState } from "react";
import logo2 from "../../assets/metaforktech-logo.webp";
import emailjs from "@emailjs/browser";
// ContactPopup
// Single-file React component (Tailwind CSS required in your project)
// - opens automatically when mounted
// - shows meta title, short description, phone input, submit and close
// - responsive, accessible, and simple validation

export default function ContactPopup({
  openOnMount = true,
  onSubmit = null, // (phone) => Promise or void
  title = "MetaForTech",
  description = "আমরা আপনার আইডিয়াকে সফটওয়্যারে রূপ দিতে অথবা টেকনোলজি সম্পর্কীয় সমস্যা সমাধান করতে প্রস্তুত 🚀 আপনি  বাংলাদেশে অবস্থান করলে নিচে ফোন নাম্বার দিন — আমাদের টিম আপনার সাথে যোগাযোগ করবে। আর যদি বিদেশে অবস্থান করে থাকেন তবে “Contact Us” বাটনে ক্লিক করে আমাদের  বিস্তারিত জানান।",
  placeholder = "Enter phone number",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (openOnMount) {
      // small delay for nicer visual when navigating to a page
      const t = setTimeout(() => setIsOpen(true), 300);
      return () => clearTimeout(t);
    }
  }, [openOnMount]);

  function validatePhone(value) {
    const trimmed = value.replace(/[\s\-()+]/g, "");
    // BD mobile numbers: start with 01, total 11 digits
    if (!/^01[3-9][0-9]{8}$/.test(trimmed)) {
      return "Please enter a valid Bangladesh phone number";
    }
    return "";
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");

    const v = validatePhone(phone);
    if (v) {
      setError(v);
      return;
    }

    try {
      setLoading(true);

      // 👇 EmailJS configuration
      const serviceID = "service_22gjm8p";
      const templateID = "template_b01c42l";
      const publicKey = "jDN8tIyhXAvaIZshu";

      const templateParams = {
        phone: phone,
      };

      await emailjs.send(serviceID, templateID, templateParams, publicKey);

      //   if (onSubmit) {
      //     await onSubmit(phone);
      //   } else {
      //     // default demo flow: fake 1s delay
      //     await new Promise((r) => setTimeout(r, 900));
      //   }
      setSuccess(
        "✅ Phone number sent successfully! Amra apnar shate contact korbo soon."
      );
      setPhone("");
      setTimeout(() => setIsOpen(false), 2000);
    } catch (err) {
      setError("Submit korte problem holo. Poroborti te abar try korun.");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      aria-modal="true"
      role="dialog"
      aria-label="Contact popup"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-md transform overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/5">
        {/* header */}
        <div className="flex flex-col gap-2 p-5 sm:p-6">
          {/* Top row: logo + title + close button */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 flex-none items-center justify-center rounded-xl text-white text-lg font-semibold ">
                <img
                  src={logo2}
                  alt="Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="text-base font-semibold leading-6 text-slate-900">
                {title}
              </h3>
            </div>

            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close contact form"
              className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Description below */}
          <p className="text-sm text-slate-600">{description}</p>
        </div>

        {/* body */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 border-t border-slate-100 px-5 pb-6 sm:px-6"
        >
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-slate-700"
          >
            Phone Number
          </label>
          <div className="flex gap-2">
            <span className="inline-flex items-center rounded-l-md border border-r-0 border-slate-200 bg-slate-50 px-3 text-sm text-slate-600">
              +88
            </span>
            <input
              id="phone"
              name="user_phone" // ✅ better for EmailJS
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={placeholder}
              className="w-full rounded-r-md border border-slate-200 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              aria-invalid={!!error}
              aria-describedby={error ? "phone-error" : undefined}
            />
          </div>

          {error && (
            <p id="phone-error" className="text-sm text-red-600">
              {error}
            </p>
          )}

          {success && <p className="text-sm text-green-700">{success}</p>}

          <div className="flex items-center justify-between gap-3">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
            >
              {loading ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="opacity-25"
                  />
                  <path
                    d="M4 12a8 8 0 018-8"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="opacity-75"
                  />
                </svg>
              ) : (
                "Submit"
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setPhone("");
                setError("");
                setSuccess("");
              }}
              className="text-sm text-slate-600 underline-offset-2 hover:underline"
            >
              Clear
            </button>
          </div>
        </form>

        {/* footer small note */}
      </div>
    </div>
  );
}

// USAGE:
// 1) Ensure Tailwind CSS is configured in your project.
// 2) Import and render <ContactPopup onSubmit={async (phone) => { await sendToServer(phone) }} />
// 3) The popup opens on mount; to control opening externally, wrap it with a parent that conditionally mounts it.
