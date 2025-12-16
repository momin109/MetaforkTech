import React, { useRef, useState } from "react";
import { Phone, Mail, Home } from "lucide-react";
// import emailjs from "emailjs-com";
import emailjs from "@emailjs/browser";

const ContactSection = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target); // form.current না হলেও চলে
    const name = formData.get("user_name").trim();
    const email = formData.get("user_email").trim();
    const phone = formData.get("user_phone").trim();
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();

    if (!name || !email || !phone || !subject || !message) {
      setStatus("⚠️ Please fill in all fields.");
      setTimeout(() => setStatus(""), 4000);
      return;
    }

    emailjs
      .sendForm("service_22gjm8p", "template_etnk4rb", form.current, {
        publicKey: "jDN8tIyhXAvaIZshu",
      })
      .then(
        () => {
          // console.log("SUCCESS!");
          setStatus("✅ Message sent successfully!");

          e.target.reset();
          setTimeout(() => setStatus(""), 4000);
        },
        (error) => {
          console.log("FAILED...", error.text);
          setStatus("❌ Failed to send message. Please try again.");
          setTimeout(() => setStatus(""), 4000);
        }
      );
  };

  // const sendEmail = (e) => {
  //   e.preventDefault();

  //   // 🔹 1️⃣ - Admin Message (আপনি নিজে পাবেন)
  //   emailjs
  //     .sendForm("service_22gjm8p", "template_etnk4rb", form.current, {
  //       publicKey: "jDN8tIyhXAvaIZshu",
  //     })
  //     .then(
  //       () => {
  //         console.log("Admin mail sent!");

  //         // 🔹 2️⃣ - Auto Reply to user (user_email এ)
  //         emailjs
  //           .sendForm("service_22gjm8p", "template_b01c42l", form.current, {
  //             publicKey: "jDN8tIyhXAvaIZshu",
  //           })
  //           .then(
  //             () => {
  //               console.log("Auto reply sent!");
  //               alert("✅ Message sent successfully!");
  //             },
  //             (error) => {
  //               console.log("Auto reply failed:", error.text);
  //             }
  //           );
  //       },
  //       (error) => {
  //         console.log("Admin mail failed:", error.text);
  //       }
  //     );
  // };

  return (
    <section className="bg-white py-12 px-4 md:px-8">
      <h3 className="text-center text-3xl md:text-4xl py-8 font-bold">
        Contact Us
      </h3>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {/* Left Side - Contact Form */}
        <div className="md:col-span-2 bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-2 text-center md:text-left">
            Get in Touch
          </h2>
          <p className="text-gray-600 mb-8">
            Give us a call or drop by anytime, we endeavour to answer all
            enquiries within 24 hours.
          </p>

          <form ref={form} onSubmit={sendEmail} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="user_name"
                placeholder="Full Name"
                className="w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              />
              <input
                type="tel"
                name="user_phone"
                placeholder="Mobile Number"
                className="w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="email"
                name="user_email"
                placeholder="Email"
                className="w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              />
              <input
                type="text"
                name="subject"
                placeholder="Your Subject"
                className="w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
              />
            </div>

            <textarea
              rows="4"
              name="message"
              placeholder="How can we help?"
              className="w-full border border-gray-200 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
            ></textarea>

            {/* <div className="flex items-center space-x-2">
              <input type="checkbox" id="terms" className="w-4 h-4" />
              <label htmlFor="terms" className="text-gray-600 text-sm">
                I agree to the Terms & Conditions
              </label>
            </div> */}

            <button
              type="submit"
              className="bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] text-white px-6 py-3 rounded-md font-semibold hover:opacity-90 transition"
            >
              SEND MESSAGE
            </button>
          </form>
          {/* Success / Error Message */}
          {status && (
            <p className="mt-3 text-center text-sm font-medium text-green-600">
              {status}
            </p>
          )}
        </div>

        {/* Right Side - Contact Info */}
        <div className="space-y-6">
          {/* Call Us */}
          <div className="flex items-start gap-4 bg-white shadow-lg rounded-xl p-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-md bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] text-white">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Call Us</h4>
              <p className="text-gray-600 text-sm">+880 1533-123028</p>
              {/* <p className="text-gray-600 text-sm">Monday-Friday (9am-5pm)</p> */}
            </div>
          </div>

          {/* Email Us */}
          <div className="flex items-start gap-4 bg-white shadow-lg rounded-xl p-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-md bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] text-white">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Email Us</h4>
              <p className="text-gray-600 text-sm">info@metaforktech.work.gd</p>
              {/* <p className="text-gray-600 text-sm">
                Web: https://metaforktech.com
              </p> */}
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-4 bg-white shadow-lg rounded-xl p-6">
            <div className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-md bg-gradient-to-r from-[#01DBE5]  to-[#7307FD] text-white">
              <Home className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
              <p className="text-gray-600 text-sm">Dhanmondi-32</p>
              <p className="text-gray-600 text-sm">Jigatala TSO-1209, Dhaka</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

//Service ID: service_22gjm8p

// import { Phone, Mail, MapPin } from "lucide-react";
// // import contactImage from "../../assets/logo.jpg";
// import logo from "../../assets/metaforktech-logo.webp";
// import { useState } from "react";

// export default function Contact() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     subject: "",
//     message: "",
//   });
//   const [errors, setErrors] = useState({});
//   const [success, setSuccess] = useState("");

//   // Handle input change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" }); // clear error as user types
//   };
//   const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

//   //handle submit
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     let newErrors = {};

//     if (!formData.name.trim()) newErrors.name = "Name is required";
//     if (!formData.email.trim()) newErrors.email = "Email is required";
//     else if (!validateEmail(formData.email))
//       newErrors.email = "Invalid email format";
//     if (!formData.subject.trim()) newErrors.subject = "Message is required";
//     if (!formData.message.trim()) newErrors.message = "Message is required";

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//       setSuccess("");
//       return;
//     }

//     // Simulate form submission
//     console.log("Form submitted:", formData);
//     setSuccess("✅ Your message has been sent successfully!");
//     alert("✅ Your message has been sent successfully!");
//     setFormData({ name: "", email: "", subject: "", message: "" });
//   };

//   return (
//     <section className="max-w-7xl mx-auto px-4 py-12">
//       {/* Title */}
//       <h2 className="text-center text-3xl md:text-4xl font-bold mb-8">
//         Contact Us
//       </h2>
//       {/* className="bg-gradient-to-r from-[#01DBE5] via-[#7307FD] to-[#02AEFA] p-6 text-white rounded-lg" */}
//       {/* Info Boxes */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-center md:text-left">
//         {/* Call */}
//         <div className="flex flex-col items-center md:items-start gap-2 p-6 dark:bg-gray-800">
//           <div className="w-14 h-14 p-3 border-2 border-gray-400 rounded-full mx-auto md:mx-0 flex items-center justify-center bg-gradient-to-r from-[#01DBE5] via-[#7307FD] to-[#02AEFA] text-white">
//             <Phone className="w-8 h-8" />
//           </div>

//           <p>+8801951279982</p>
//           <p>Monday-Friday (9am-5pm)</p>
//         </div>

//         {/* Email */}
//         <div className="flex flex-col items-center md:items-start gap-2 p-6 dark:bg-gray-800">
//           <div className="w-14 h-14 p-3 border-2 border-gray-400 rounded-full mx-auto md:mx-0 flex items-center justify-center bg-gradient-to-r from-[#01DBE5] via-[#7307FD] to-[#02AEFA] text-white">
//             <Mail className="w-8 h-8" />
//           </div>

//           <p>info@metaforktech.com</p>
//           <p>Web: https://metaforktech.com/</p>
//         </div>

//         {/* Location */}
//         <div className="flex flex-col items-center md:items-start gap-2 p-6 dark:bg-gray-800">
//           <div className="w-14 h-14 p-3 border-2 border-gray-400 rounded-full mx-auto md:mx-0 flex items-center justify-center bg-gradient-to-r from-[#01DBE5] via-[#7307FD] to-[#02AEFA] text-white">
//             <MapPin className="w-8 h-8" />
//           </div>

//           <p>Dhanmondi-32</p>
//           <p>Jigatala TSO-1209, Dhaka</p>
//         </div>
//       </div>

//       {/* Image + Form */}
//       <div className="flex flex-col md:flex-row gap-8 items-start">
//         {/* Left Side Image */}
//         <div className="md:w-1/2 w-full flex justify-start">
//           <img
//             src={logo}
//             alt="Contact"
//             className="w-3/4 md:w-1/2 h-auto object-cover rounded-lg shadow"
//           />
//         </div>

//         {/* Right Side Form */}
//         <div className="md:w-1/2 w-full dark:bg-gray-800 p-6 rounded-lg">
//           <form onSubmit={handleSubmit} className="flex flex-col gap-4">
//             <input
//               type="text"
//               name="name"
//               onChange={handleChange}
//               value={formData.name}
//               placeholder="Name"
//               className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
//             />
//             {errors.name && (
//               <p className="text-red-500 text-sm">{errors.name}</p>
//             )}
//             <input
//               type="email"
//               name="email"
//               placeholder="Email"
//               onChange={handleChange}
//               value={formData.email}
//               className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
//             />
//             {errors.email && (
//               <p className="text-red-500 text-sm">{errors.email}</p>
//             )}
//             <input
//               type="text"
//               name="subject"
//               placeholder="Subject"
//               value={formData.subject}
//               onChange={handleChange}
//               className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
//             />
//             {errors.subject && (
//               <p className="text-red-500 text-sm">{errors.subject}</p>
//             )}
//             <textarea
//               placeholder="Message"
//               name="message"
//               onChange={handleChange}
//               value={formData.message}
//               className="w-full p-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 h-32"
//             ></textarea>
//             {errors.message && (
//               <p className="text-red-500 text-sm">{errors.message}</p>
//             )}
//             <button
//               type="submit"
//               className="bg-gradient-to-r from-[#01DBE5] via-[#7307FD] to-[#02AEFA] p-6 text-white rounded-lg"
//             >
//               Send Message
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// }
