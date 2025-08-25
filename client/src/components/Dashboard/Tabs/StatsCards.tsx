import { BarChart3, AlertTriangle, Clock, CheckCircle } from "lucide-react";

interface StatsProps {
  stats: {
    total: number;
    started: number;
    completed: number;
    resolved: number;
  };
}

export default function StatsCards({ stats }: StatsProps) {
  const cards = [
    {
      title: "Total Tickets",
      value: stats.total,
      icon: <BarChart3 className="w-6 h-6 text-blue-600" />,
      color: "bg-blue-100",
    },
    {
      title: "Started Tickets",
      value: stats.started,
      icon: <AlertTriangle className="w-6 h-6 text-red-600" />,
      color: "bg-red-100",
    },
    {
      title: "In Progress",
      value: stats.completed,
      icon: <Clock className="w-6 h-6 text-yellow-600" />,
      color: "bg-yellow-100",
    },
    {
      title: "Resolved",
      value: stats.resolved,
      icon: <CheckCircle className="w-6 h-6 text-green-600" />,
      color: "bg-green-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-base-200 rounded-lg p-6 border border-base-300 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-base-content/70 mb-1">{card.title}</p>
            <p className="text-2xl font-bold text-base-content">{card.value}</p>
          </div>
          <div className={`${card.color} p-3 rounded-lg`}>{card.icon}</div>
        </div>
      ))}
    </div>
  );
}
