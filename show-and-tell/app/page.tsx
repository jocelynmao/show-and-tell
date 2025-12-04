"use client";

import {useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function Page() {
    const chartRef = useRef<HTMLCanvasElement | null>(null);
    const chartInstanceRef = useRef<any>(null);

    useEffect(() => {
        if (!chartRef.current) return;

        const data = {
            labels: [
                'Total Posts',
                'Total Contributions',
                'Students Enrolled'
            ],
            datasets: [{
                label: 'Piazza Frequencies',
                data: [178, 437, 77],
                backgroundColor: [
                    "#89023e80",
                    "#ea638c80",
                    "#ffd9da80",
                ],
                borderColor: [
                    "#89023e",
                    "#ea638c",
                    "#ffd9da",
                ],
                borderWidth: 2
            }]
        };

        const config = {
            type: 'bar',
            data: data,
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            },
        };

        chartInstanceRef.current = new Chart(chartRef.current, config);
    }, []);

    return (
        <div className="p-10 flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-6">Chart Demo!</h1>
            <h2 className="text-2xl font-bold mb-6">Piazza Frequencies</h2>

            <canvas ref={chartRef} width={400} height={400}></canvas>
        </div>
    );
}