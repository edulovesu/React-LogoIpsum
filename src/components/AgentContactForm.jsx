import { useState } from 'react'

export default function AgentContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    alert('Message sent!')
    setForm({ name: '', phone: '', email: '', message: '' })
  }

  return (
    <div className="flex-1 basis-72 bg-white rounded-xl p-5 md:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex flex-col gap-3">
      {/* Agent card */}
      <div className="flex items-center gap-3 bg-[#f5f5f5] p-3 rounded-lg mb-1">
        <img
          src="images/Agent.png"
          alt="Agent"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <div className="font-semibold text-sm">Kayley Hall</div>
          <div className="text-[#ffb41a] text-xs cursor-pointer hover:underline">View profile</div>
        </div>
      </div>

      {/* Inputs */}
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        type="text"
        placeholder="Name"
        className="w-full px-4 py-3 border border-[#eee] rounded-lg text-sm outline-none text-gray-700 focus:border-[#ffb41a] transition-colors"
      />
      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        type="text"
        placeholder="Phone"
        className="w-full px-4 py-3 border border-[#eee] rounded-lg text-sm outline-none text-gray-700 focus:border-[#ffb41a] transition-colors"
      />
      <input
        name="email"
        value={form.email}
        onChange={handleChange}
        type="email"
        placeholder="Email"
        className="w-full px-4 py-3 border border-[#eee] rounded-lg text-sm outline-none text-gray-700 focus:border-[#ffb41a] transition-colors"
      />
      <textarea
        name="message"
        value={form.message}
        onChange={handleChange}
        placeholder="Hello, I am interested in..."
        className="w-full px-4 py-3 border border-[#eee] rounded-lg text-sm outline-none text-gray-700 h-20 resize-none focus:border-[#ffb41a] transition-colors"
      />
      <button
        onClick={handleSubmit}
        className="w-full bg-[#1a1a1a] text-white py-4 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#333] transition-colors"
      >
        Learn more →
      </button>
    </div>
  )
}
