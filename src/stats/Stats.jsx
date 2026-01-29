import StatsCard from "./StatsCard";
// A
const Stats = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <StatsCard title="Total Calls Today" value="127" value2={`+12%`}></StatsCard>
            <StatsCard title="Answered Calls" value="98" value2={`+77% `}></StatsCard>
            <StatsCard title="Warm Transfers" value="23" value2={`+18% `}></StatsCard>
            <StatsCard title="Warm Transfers" value="23" value2={`+12%`}></StatsCard>
            <StatsCard title="Warm Transfers" value="23" value2={`-3%`}></StatsCard>
            <StatsCard title="Warm Transfers" value="23" value2={`+15%`}></StatsCard>
        </div>
    );
};

export default Stats;