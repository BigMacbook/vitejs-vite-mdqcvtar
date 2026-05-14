import { useEffect, useState } from "react";

const hospitalsBase = [
  "Sheba Medical Center",
  "Ichilov Hospital",
  "Beilinson Hospital",
  "Assuta Ashdod",
  "Meir Medical Center"
];

function generateRandomData() {
  return hospitalsBase.map((name) => {
    const load = Math.floor(Math.random() * 100); // 0-100
    let status = "Low";

    if (load > 70) status = "High";
    else if (load > 40) status = "Medium";

    const waitTime = Math.floor(10 + (load / 100) * 240); // 10–250 min

    return {
      name,
      load,
      status,
      waitTime
    };
  });
}

export default function ERDashboard() {
  const [data, setData] = useState(generateRandomData());

  useEffect(() => {
    const interval = setInterval(() => {
      setData(generateRandomData());
    }, 60000); // update every 1 minute

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">ER Load Dashboard</h1>

      <div className="grid gap-4">
        {data.map((h, idx) => (
          <div key={idx} className="bg-white p-4 rounded-2xl shadow">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold">{h.name}</h2>
              <span
                className={
                  h.status === "High"
                    ? "text-red-600"
                    : h.status === "Medium"
                    ? "text-yellow-600"
                    : "text-green-600"
                }
              >
                {h.status}
              </span>
            </div>

            <div className="mt-2">
              <p>Load: {h.load}%</p>
              <p>Estimated wait: {h.waitTime} min</p>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full mt-2">
              <div
                className="h-2 rounded-full bg-blue-500"
                style={{ width: `${h.load}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}