const StatsCard = ({ title, value, icon, value2 }) => {
  return (
    <div className="card bg-base-300 p-4">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm opacity-70">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
          <p
            className={`text-lg               ${
              value2?.includes("+")
                ? "text-success"
                : value2?.includes("-")
                  ? "text-error"
                  : ""
            }`}
          >
            {value2}
          </p>
        </div>
        <div className="text-primary text-xl">{icon}</div>
      </div>
    </div>
  );
};

export default StatsCard;
