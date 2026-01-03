'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from 'react-icons/fa'
import Link from 'next/link'

export default function Footer() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const form = new FormData();
  form.append('entry.264812534', formData.name);    // Name
  form.append('entry.1722610921', formData.email);  // Email
  form.append('entry.366426599', formData.message); // Message

  try {
    await fetch(
      'https://docs.google.com/forms/d/e/1FAIpQLSdzjer3kFZuM2D6AudzCKZv44OUVx3vImrPgvxeChIjw2hIjA/formResponse',
      {
        method: 'POST',
        mode: 'no-cors',
        body: form,
      }
    );

    setSubmitted(true);
  } catch (error) {
    console.error('Submission failed:', error);
  }
  }

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' })
    setSubmitted(false)
  }

  return (
    <footer className="bg-black text-white py-10 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left - Contact Form */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Contact Us</h2>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-400 space-y-4"
            >
              <p className="text-lg font-medium">✅ Message Sent!</p>
              <button
                onClick={resetForm}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                Submit another response
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none"
              />
              <textarea
                name="message"
                placeholder="Message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 rounded text-white focus:outline-none"
              />
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
              >
                Send Message
              </motion.button>
            </form>
          )}
        </div>

        {/* Middle - Contact Info & Socials */}
        <div className='ml-20'>
          <h2 className="text-xl font-semibold mb-4">Connect</h2>
          <div className="space-y-2">
            <p>Email: preritnagpal1234@gmail.com</p>
            <p>Mobile: +91 9690058658</p>
            <div className="flex gap-4 mt-3">
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="https://github.com/preritnagpal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FaGithub size={20} />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.1 }}
                href="www.linkedin.com/in/preritnagpal"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                <FaLinkedin size={20} />
              </motion.a>
              <motion.a
  whileHover={{ scale: 1.1 }}
  href="https://mail.google.com/mail/?view=cm&to=preritnagpal1234@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  className="text-gray-400 hover:text-white transition"
>
  <FaEnvelope size={20} />
</motion.a>

            </div>
          </div>
        </div>

        {/* Right - Navigation Links */}
        <div className='ml-20'>
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            {['Home', 'Project', 'Skills', 'Experience','Certificates'].map((item) => (
              <li key={item}>
                <Link
                  href={`/${item.toLowerCase()}`}
                  className="text-gray-400 hover:text-white dark:hover:text-white transition"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
     

      <div className="text-center text-gray-400 mt-10 text-sm">
        © {new Date().getFullYear()} Your Name. All rights reserved.
      </div>
    </footer>
  )
}
