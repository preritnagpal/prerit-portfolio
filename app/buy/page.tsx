"use client";

import { useState } from "react";
import {
  FiCheckCircle,
  FiLock,
  FiMail,
  FiUser,
  FiDollarSign,
  FiYoutube,
} from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";

export default function PaymentForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    txnId: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const gForm = new FormData();
    gForm.append("entry.352323444", formData.name);
    gForm.append("entry.1631414466", formData.email);
    gForm.append("entry.1667284961", formData.txnId);

    await fetch(
      "https://docs.google.com/forms/d/e/1FAIpQLSc8_JyEym1nyPjUlGI19MTNeFvUOuYtvRm4hEHUe5UJR2cGvA/formResponse",
      {
        method: "POST",
        mode: "no-cors",
        body: gForm,
      }
    );

    setSubmitted(true);
  };

  return (
    <section className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-black">
    <div className="max-w-5xl mx-auto p-6 md:p-10 space-y-10 text-gray-800 dark:text-white ">
      <header className="text-center space-y-2">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Get Full Source Code Access
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          One-time payment. Instant delivery. No hidden fees.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Payment Details */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border dark:border-gray-700 space-y-4">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-yellow-700 dark:text-yellow-200 text-sm bg-yellow-100 dark:bg-yellow-900/20 px-3 py-1 rounded-full">
              <FiLock size={14} /> Secure Payment
            </span>
            <h3 className="text-xl font-semibold mt-3">Scan to Pay ₹199</h3>
          </div>
          <img
            src="/qr.jpeg"
            alt="QR Code"
            className="mx-auto w-40 h-40 rounded-lg border"
          />
          <p className="text-center text-base text-gray-500 dark:text-gray-400">
            UPI ID: 9690058658@ptsbi
          </p>
          <div className="flex flex-col gap-2">
            <a
              href="https://youtu.be/khiEoRTCMGU"
              target="_blank"
              className="bg-red-600 hover:bg-red-700 text-white text-sm py-2 px-4 rounded flex items-center justify-center gap-2"
            >
              <FiYoutube /> Watch Demo
            </a>
            <a
              href="https://prerit-1906.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-sm py-2 px-4 rounded flex items-center justify-center gap-2"
            >
              Live Preview
            </a>
          </div>
        </div>

        {/* Form Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border dark:border-gray-700">
          <h2 className="text-xl font-semibold mb-4 text-center flex items-center justify-center gap-2">
            <FiMail /> Submit Payment Details
          </h2>

          {submitted ? (
            <div className="text-center space-y-3">
              <FiCheckCircle className="text-green-600 dark:text-green-400 text-4xl mx-auto" />
              <p className="text-green-700 dark:text-green-300 font-medium">
                Payment Received! Code will be sent to your email.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Didn’t receive it? Check spam or <a className="underline" href="mailto:youremail@example.com">email us</a>.
              </p>
              <a
                href="https://wa.me/919690058658"
                target="_blank"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm"
              >
                <BsWhatsapp /> Need Help? WhatsApp
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-600"
                />
              </div>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-600"
                />
              </div>
              <div className="relative">
                <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="txnId"
                  placeholder="Transaction/UPI Ref ID"
                  required
                  value={formData.txnId}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-600"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 rounded-lg font-medium hover:opacity-90 flex items-center justify-center gap-2"
              >
                <FiCheckCircle /> Verify Payment
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Features Grid */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border shadow-md dark:border-gray-700">
        <h3 className="text-xl font-bold text-center mb-5">What You’ll Get</h3>
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-3 text-base text-gray-700 dark:text-gray-200">
          {[
            "SEO Optimized",
            "Dark Mode Ready",
            "Easy to Customize",
            "Full Source Code",
            "Next.js + Tailwind",
            "TypeScript Ready",
            "Responsive UI",
            "Google Form Connected",
            "Instant Delivery",
          ].map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <FiCheckCircle className="text-green-500" /> {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
     </section>
  );
}
