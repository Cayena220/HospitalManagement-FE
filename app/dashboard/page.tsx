export default function PatientDashboard() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Patient Overview</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <Card title="Upcoming Appointments" value="2" />
        <Card title="Medical Records" value="5" />
        <Card title="Prescriptions" value="3" />
      </div>
    </div>
  );
}

function Card({ title, value }: any) {
  return (
    <div className="p-6 bg-white dark:bg-zinc-900 rounded-xl border">
      <p className="text-sm text-zinc-500">{title}</p>
      <h3 className="text-2xl font-bold">{value}</h3>
    </div>
  );
}