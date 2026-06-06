export default function ActivityTile() {
  const activity = [40, 60, 80, 30, 90, 70, 100];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="bg-slate-800 rounded-2xl p-6 shadow-lg border border-slate-700">
      <h2 className="text-xl font-bold mb-6">
        Weekly Activity
      </h2>

      <div className="flex items-end justify-between h-40">
        {activity.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2"
          >
            <div
              className="bg-green-500 w-10 rounded-t"
              style={{
                height: `${item}px`,
              }}
            />

            <span className="text-xs text-gray-400">
              {days[index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}