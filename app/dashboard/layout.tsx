export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-zinc-900 border-r p-6 hidden md:block">
        <h2 className="text-xl font-bold text-blue-600 mb-8">
          MediCore
        </h2>

        <nav className="flex flex-col gap-4 text-sm">
          <a href="/dashboard">Dashboard</a>
          <a href="/dashboard/appointments">Appointments</a>
          <a href="/dashboard/patients">Patients</a>
          <a href="/dashboard/doctors">Doctors</a>
          <a href="/dashboard/admin">Admin</a>
        </nav>
      </aside>

      {/* Content */}
      <div className="flex-1">
        {/* Topbar */}
        <header className="w-full border-b px-6 py-4 flex justify-between">
          <h1 className="font-semibold">Dashboard</h1>
          <button className="text-sm">Logout</button>
        </header>

        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}