export default function SIdebar() {
  return (
    <div className="w-64 min-h-screen border-r p-4">
      <h2 className="text-2xl font-bold mb-6">
        Dashboard
      </h2>

      <ul className="space-y-4">
        <li>🏠 Home</li>
        <li>📚 Courses</li>
        <li>📊 Analytics</li>
        <li>⚙️ Settings</li>
      </ul>
    </div>
  );
}