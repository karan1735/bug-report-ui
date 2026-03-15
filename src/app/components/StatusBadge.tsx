interface StatusBadgeProps {
  status: "Open" | "In Progress" | "Resolved" | "Closed";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const styles = {
    Open: "bg-red-100 text-red-700 border-red-200",
    "In Progress": "bg-orange-100 text-orange-700 border-orange-200",
    Resolved: "bg-green-100 text-green-700 border-green-200",
    Closed: "bg-gray-100 text-gray-700 border-gray-200",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`}
    >
      {status}
    </span>
  );
}
