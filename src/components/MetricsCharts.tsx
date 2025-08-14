import React, { useMemo } from "react";
import type { Cocktail } from "../types/cocktail";
import { Pie, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { BAR_CHART_COLOR, BAR_CHART_LABEL, PIE_CHART_COLOR } from "../Utills/utills";

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

interface Props {
  cocktails: Cocktail[];
}

const MetricsCharts: React.FC<Props> = ({ cocktails }) => {
  const alcoholCounts = cocktails.reduce(
    (acc, c) => {
      if (c.strAlcoholic?.toLowerCase().includes("non")) acc.nonAlcoholic += 1;
      else acc.alcoholic += 1;
      return acc;
    },
    { alcoholic: 0, nonAlcoholic: 0 }
  );

  const glassCounts: { [glass: string]: number } = {};
  cocktails.forEach((cocktail) => {
    glassCounts[cocktail.strGlass] = (glassCounts[cocktail.strGlass] ?? 0) + 1;
  });
  const glasses = Object.keys(glassCounts);

  const barData = useMemo(() => ({
    labels: BAR_CHART_LABEL,
    datasets: [{
      label: "Count",
      data: [alcoholCounts.alcoholic, alcoholCounts.nonAlcoholic],
      backgroundColor: BAR_CHART_COLOR,
    }],
  }), [alcoholCounts]);

  const pieData = useMemo(() => ({
    labels: glasses,
    datasets: [{
      data: glasses.map((g) => glassCounts[g]),
      backgroundColor: PIE_CHART_COLOR,
    }],
  }), [glasses, glassCounts]);

  return (
    <section className="my-10">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Cocktail Metrics & Insights
      </h2>

      <div className="flex flex-col md:flex-row md:justify-center md:gap-12">
        <div className="w-full md:w-[28rem] h-[300px]">
          <h4 className="font-semibold mb-2 text-center">
            Alcoholic vs Non-Alcoholic
          </h4>
          <div className="h-[250px]">
            <Bar data={barData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="w-full md:w-[28rem] h-[300px] mt-6 md:mt-0">
          <h4 className="font-semibold mb-2 text-center">Glass Type Usage</h4>
          <div className="h-[250px]">
            <Pie data={pieData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MetricsCharts;
