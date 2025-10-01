import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { HistoricalChart } from "../Api";
import axios from "axios";
import { Line } from "react-chartjs-2";
import { useSelector } from "react-redux";

const Chart = () => {
  const currency = useSelector((store) => store.currency.currency);
  const { id } = useParams();

  const [arr, setArr] = useState([]); // default empty array
  const [days, setDays] = useState(1);

  // Fetch historical chart data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(HistoricalChart(id, days, currency));
        setArr(response.data.prices);
      } catch (err) {
        console.log(err.message);
      }
    };

    fetchData();
  }, [id, days, currency]); // all dependencies included

  // Time/Date formatting for x-axis labels
  const getLabel = (timestamp) => {
    const date = new Date(timestamp);
    if (days === 1) {
      const hours = date.getHours();
      const minutes = date.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
      return `${formattedHours}:${minutes < 10 ? "0" + minutes : minutes} ${ampm}`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const dayOptions = [
    { label: "24 Hours", value: 1 },
    { label: "30 Days", value: 30 },
    { label: "3 Months", value: 90 },
    { label: "1 Year", value: 365 },
  ];

  return (
    <div className="w-[97vw] lg:w-[73vw] flex flex-col gap-[2vh] pb-9 lg:pb-0 p-3 lg:pt-[5vh] text-[#FAF0E6]">
      {/* Chart */}
      <Line
        data={{
          labels: arr.map((coin) => getLabel(coin[0])),
          datasets: [
            {
              data: arr.map((coin) => coin[1]),
              label: `Price (Past ${days} Days) in ${
                currency === "usd" ? "$" : "₹"
              }`,
              borderColor: "skyblue",
            },
          ],
        }}
        options={{
          elements: { point: { radius: 1 } },
        }}
      />

      {/* Day Selection Buttons */}
      <div className="flex flex-wrap gap-4 justify-evenly text-xs md:text-base">
        {dayOptions.map((option) => (
          <button
            key={option.value}
            className={`h-[35px] w-[20vw] md:w-[15vw] border border-white rounded-sm font-medium transition-colors duration-200 ${
              days === option.value
                ? "bg-[#87CEEB] text-black"
                : "bg-transparent text-white hover:bg-[#87CEEB] hover:text-black"
            }`}
            onClick={() => setDays(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Chart;
