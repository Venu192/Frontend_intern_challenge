export default function HeroTile() {
  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">
      <h2 className="text-3xl font-bold">
        Welcome Back, Venu 👋
      </h2>

      <p className="mt-2 text-gray-400">
        Track your learning progress and stay consistent.
      </p>

      <div className="mt-4 flex gap-6">
        <div>
          <p className="text-gray-400 text-sm">
            Learning Streak
          </p>
          <p className="text-xl font-bold">
            🔥 7 Days
          </p>
        </div>

        <div>
          <p className="text-gray-400 text-sm">
            Goal
          </p>
          <p className="text-xl font-bold">
            🎯 Full Stack Developer
          </p>
        </div>
      </div>
    </div>
  );
}