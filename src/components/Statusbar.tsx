import '../styles/Components/statusbar.css';


interface StatItem {
  percentage: string;
  title: string;
}

const StatsSection = () => {
  const stats: StatItem[] = [
    {
      percentage: "30%",
      title: "Reduction in Collection Costs",
    },
    {
      percentage: "40%",
      title: "Decrease in Carbon Emissions",
    },
    {
      percentage: "25%",
      title: "Improvement in Collection Efficiency",
    },
    {
      percentage: "500+",
      title: "Smart Bins Deployed",
    }
  ];

  return (
    <section className="stats-section">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-item">
            <div className="stat-percentage">{stat.percentage}</div>
            <div className="stat-text">
              <h3 className="stat-title">{stat.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsSection;