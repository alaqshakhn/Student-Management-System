
import "./StatCard.css";

function StatCard({ title, value, icon: Icon, color, change }) {
  return (
    <div className="stat-card">

      <div className="stat-card-top">
        <div className="stat-icon" style={{ background: color }}>
          <Icon size={23} color="#ffffff" />
        </div>

        <span className="stat-change">{change}</span>
      </div>

      <p className="stat-title">{title}</p>

      <h2 className="stat-value">{value}</h2>

    </div>
  );
}

export default StatCard;
