"use client"

import { motion } from "framer-motion"

export default function Home() {
  return (
    <main className="bg-white text-gray-900">

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-bold leading-tight tracking-tight"
          >
            AI Marketing That
            <span className="text-indigo-600"> Scales Your Growth</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Automate campaigns, analyze performance, and generate high-converting content —
            all in one AI-powered platform built for startups, creators, and agencies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-10 flex justify-center gap-4 flex-wrap"
          >
            <button className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg">
              Start Free Trial
            </button>

            <button className="px-8 py-4 bg-gray-100 rounded-xl font-semibold hover:bg-gray-200 transition">
              Book Demo
            </button>
          </motion.div>

          <p className="mt-4 text-sm text-gray-500">
            14-day free trial • No credit card required
          </p>
        </div>
      </section>

      {/* SOCIAL PROOF */}
      <section className="py-12 border-t border-b bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-500">
          Trusted by 4,000+ growing brands worldwide
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold">
              Everything You Need to Scale
            </h2>
            <p className="mt-4 text-gray-600">
              Built for modern marketing teams who want automation, analytics, and AI — without complexity.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            {[
              {
                title: "AI Content Engine",
                desc: "Generate ads, emails, landing pages, and social content in seconds."
              },
              {
                title: "Advanced Analytics",
                desc: "Track performance, optimize campaigns, and predict growth trends."
              },
              {
                title: "Smart Automation",
                desc: "Automate funnels, follow-ups, and lead nurturing effortlessly."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -6 }}
                className="p-8 rounded-2xl border bg-white shadow-sm"
              >
                <h3 className="text-xl font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-4 text-gray-600">
                  {feature.desc}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center px-6">
          <p className="text-2xl font-medium">
            “This platform replaced 5 marketing tools and doubled our conversion rate in 90 days.”
          </p>
          <p className="mt-4 text-gray-500">
            — Founder, Growth Startup
          </p>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">

          <h2 className="text-4xl font-bold">
            Simple, Transparent Pricing
          </h2>

          <div className="grid md:grid-cols-2 gap-10 mt-16">

            <div className="p-10 border rounded-2xl shadow-sm">
              <h3 className="text-2xl font-semibold">Starter</h3>
              <p className="mt-4 text-4xl font-bold">$29<span className="text-lg text-gray-500">/mo</span></p>
              <p className="mt-4 text-gray-600">
                Perfect for freelancers and small teams.
              </p>
              <button className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition">
                Start Free Trial
              </button>
            </div>

            <div className="p-10 border-2 border-indigo-600 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-semibold">Pro</h3>
              <p className="mt-4 text-4xl font-bold">$79<span className="text-lg text-gray-500">/mo</span></p>
              <p className="mt-4 text-gray-600">
                Advanced features for scaling teams.
              </p>
              <button className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition">
                Start Free Trial
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* EMAIL CAPTURE */}
      <section className="py-24 bg-indigo-600 text-white text-center">
        <div className="max-w-2xl mx-auto px-6">

          <h2 className="text-4xl font-bold">
            Get Early Access
          </h2>

          <p className="mt-4 opacity-90">
            Join thousands of marketers already using AI to grow faster.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              alert("Email submitted! Connect this to your backend.")
            }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="px-6 py-4 rounded-xl text-gray-900 w-full sm:w-auto"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-indigo-600 rounded-xl font-semibold hover:bg-gray-100 transition"
            >
              Join Now
            </button>
          </form>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-gray-500 text-sm">
        © 2026 MarketingAI. All rights reserved.
      </footer>

    </main>
  )
}