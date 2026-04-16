export default function Home() {
  return (
    <div className="flex flex-col items-center">

      {/* Hero Section */}
      <section className="w-full max-w-7xl px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="max-w-xl">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Smart Hospital Management System
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Manage patients, doctors, appointments, and billing—all in one secure platform.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="/dashboard"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Go to Dashboard
            </a>
            <a
              href="#features"
              className="px-6 py-3 border rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              Learn More
            </a>
          </div>
        </div>

        {/* Illustration */}
        <div className="w-full md:w-1/2 h-64 bg-blue-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center">
          <span className="text-blue-600 font-semibold">
            Hospital Dashboard Preview
          </span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="w-full max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-semibold text-center mb-12">
          Core Features
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Patient Management",
              desc: "Store and manage patient records securely.",
            },
            {
              title: "Appointment Scheduling",
              desc: "Easily schedule and track doctor appointments.",
            },
            {
              title: "Billing & Reports",
              desc: "Generate invoices and financial reports instantly.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-6 rounded-xl border bg-white dark:bg-zinc-900 hover:shadow-md transition"
            >
              <h3 className="text-xl font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-zinc-600 dark:text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="w-full bg-zinc-100 dark:bg-zinc-900 py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-4">
            Built for Modern Healthcare
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400">
            MediCore HMS simplifies hospital workflows, reduces paperwork,
            and improves patient care with a modern digital system.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl font-bold mb-4">
          Ready to streamline your hospital?
        </h2>
        <a
          href="/register"
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Get Started Now
        </a>
      </section>
    </div>
  );
}