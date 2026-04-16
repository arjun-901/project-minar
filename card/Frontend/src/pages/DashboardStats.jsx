import { useEffect, useState } from "react";
import { fetchStats } from "../utils/api";

export default function DashboardStats() {
  const [stats, setStats] = useState({ totalOrders: 0, revenue: 0 });

  useEffect(() => {
    fetchStats()
      .then((data) => {
        setStats({
          totalOrders: data.totalOrders || 0,
          revenue: data.revenue || 0,
        });
      })
      .catch(() => {
        setStats({ totalOrders: 0, revenue: 0 });
      });
  }, []);

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span>Total orders</span>
        <strong>{stats.totalOrders}</strong>
      </div>
      <div className="stat-card">
        <span>Revenue</span>
        <strong>Rs. {stats.revenue}</strong>
      </div>
      <div className="stat-card">
        <span>Average order</span>
        <strong>
          Rs. {stats.totalOrders > 0 ? Math.round(stats.revenue / stats.totalOrders) : 0}
        </strong>
      </div>
    </div>
  );
}
