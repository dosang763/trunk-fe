import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  Title,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { useEffect, useMemo, useRef, useState } from "react";
import { Line } from "react-chartjs-2";
import { useAppSelector } from "../hooks/common";

ChartJS.register(
  CategoryScale,
  LinearScale,
  Title,
  BarElement,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Filler,
);

interface IDataChart {
  label: string;
  data: number[];
  backgroundColor: any;
  borderColor: string;
  tension: number;
  fill: boolean;
}

type Props = {
  chartData: {
    label: string[];
    data: number[][];
  };
  colorStop0: string[];
  colorStop1: string[];
  borderColor: string[];
};

const LineChartComponent = ({ chartData, colorStop0, colorStop1, borderColor }: Props) => {
  const { theme } = useAppSelector((state) => state.accessibility);
  const rfChart = useRef(null);
  const [datasets, setDatasets] = useState<IDataChart[]>([]);

  const maxValue = useMemo(() => {
    return Math.max(...[Math.max(...chartData.data[0]), Math.max(...chartData.data[1])]);
  }, [chartData.data]);

  useEffect(() => {
    const canvas: any = document.getElementById("myChart");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const data = chartData.data.map((item, index) => {
      const gradientBg = ctx.createLinearGradient(0, 80, 0, 210);
      gradientBg.addColorStop(0, colorStop0[index]);
      gradientBg.addColorStop(1, colorStop1[index]);
      return {
        label: index === 0 ? "FLKZ" : "EP",
        data: item,
        backgroundColor: gradientBg,
        borderColor: borderColor[index],
        tension: 0.54,
        fill: true,
        borderWidth: 2,
      };
    });
    setDatasets(data);
  }, [rfChart, chartData]);

  return (
    <div className="relative h-full w-full min-h-[252px]">
      <Line
        ref={rfChart}
        id="myChart"
        data={{ labels: chartData.label, datasets }}
        height={100}
        width={100}
        options={{
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              labels: {
                usePointStyle: true,
                boxWidth: 12,
              },
            },
            tooltip: {
              enabled: true,
              mode: "nearest",
              boxPadding: 6,
              usePointStyle: true,
            },
          },
          scales: {
            x: {
              display: true,
              grid: {
                color: theme === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)",
                tickColor: theme === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)",
              },
              border: {
                color: theme === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)",
              },
            },
            y: {
              display: true,
              beginAtZero: true,
              max: Math.round(maxValue / 5 + 1) * 5 < 25 ? 25 : Math.round(maxValue / 5 + 1) * 5,
              grid: {
                color: theme === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)",
                tickColor: theme === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)",
              },
              border: {
                color: theme === "light" ? "rgba(0, 0, 0, 0.06)" : "rgba(255, 255, 255, 0.06)",
              },
              ticks: {
                stepSize: 5,
              },
            },
          },
          interaction: {
            mode: "nearest",
            axis: "x",
            intersect: false,
          },
          elements: {
            point: {
              radius: 0,
              hoverRadius: 0,
            },
          },
        }}
      />
    </div>
  );
};

export default LineChartComponent;
