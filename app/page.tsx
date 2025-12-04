"use client";

import {useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function Page() {
    const barChartRef = useRef<HTMLCanvasElement | null>(null);
    const barChartInstanceRef = useRef<any>(null);

    const doughnutChartRef = useRef<HTMLCanvasElement | null>(null);
    const doughnutChartInstanceRef = useRef<HTMLCanvasElement | null>(null);

    // Bar chart
    useEffect(() => {
        if (!barChartRef.current) return;

        const barData = {
            labels: [
                'Total Posts',
                'Total Contributions',
                'Students Enrolled'
            ],
            datasets: [{
                label: 'CS391 Piazza Frequencies',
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

        const barConfig = {
            type: 'bar',
            data: barData,
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            },
        };

        barChartInstanceRef.current = new Chart(barChartRef.current, barConfig);
    }, []);

    // Doughnut chart
    useEffect(() => {
        if (!doughnutChartRef.current) return;

        const doughnutData = {
            labels: [
                'Non-resident Aliens',
                'Hispanic/Latino',
                'Black, non-Hispanic',
                'White, non-Hispanic',
                'American Indian/Alaskan Native',
                'Asian, non-Hispanic',
                'Hawaiian/Pacific Islander',
                'Two or More Races, non-Hispanic',
                'Race/ethnicity unknown',
            ],
            datasets: [{
                label: 'BU Enrollment Frequencies',
                data: [3931, 2104, 1091, 5979, 9, 3776, 17, 866, 1032],
                backgroundColor: [
                    "#f5f3f480",
                    "#d3d3d380",
                    "#b1a7a680",
                    "#e5383b80",
                    "#ba181b80",
                    "#a4161a80",
                    "#66070880",
                    "#161a1d80",
                    "#0b090a80"
                ],
                borderColor: [
                    "#f5f3f4",
                    "#d3d3d3",
                    "#b1a7a6",
                    "#e5383b",
                    "#ba181b",
                    "#a4161a",
                    "#660708",
                    "#161a1d",
                    "#0b090a",
                ],
                borderWidth: 2
            }]
        };

        const doughnutConfig = {
            type: 'doughnut',
            data: doughnutData,
        };

        doughnutChartInstanceRef.current = new Chart(doughnutChartRef.current, doughnutConfig);
    }, []);

    return (
        <div className="p-10 flex flex-col items-center">
            <h1 className="text-4xl font-bold mb-6">Chart Demo!</h1>

            <div className="flex flex-col md:flex-row gap-10 items-center">

                {/* Bar Chart */}
                <div className="flex flex-col items-center">
                    <h2 className="text-2xl font-bold mb-4">CS391 Piazza Frequencies</h2>
                    <canvas ref={barChartRef} width={400} height={400}></canvas>
                </div>

                {/* Doughnut Chart */}
                <div className="flex flex-col items-center">
                    <h2 className="text-2xl font-bold mb-4">BU Racial/Ethnic Enrollment</h2>
                    <canvas ref={doughnutChartRef} width={400} height={400}></canvas>
                </div>
            </div>
        </div>
    );
}
