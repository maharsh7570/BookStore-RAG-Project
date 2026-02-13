import React from "react";

function StatCard({ title, value, subtitle }) {
  return (
    <div className="border rounded-xl p-4 shadow-sm bg-white">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
    </div>
  );
}

export default StatCard;
