export default function ChartCard({ title, subtitle, children }) {
  return (
    <div className="bg-slate-800 rounded-lg p-6 shadow-lg border border-slate-700">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-sm text-purple-300">{subtitle}</p>
      </div>
      <div className="w-full">
        {children}
      </div>
    </div>
  );
}
