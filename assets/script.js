const rawData = [
    { month: "Januari 2020", rate: 46.62 },
    { month: "Februari 2020", rate: 49.41 },
    { month: "Maret 2020", rate: 29.42 },
    { month: "April 2020", rate: 14.12 },
    { month: "Mei 2020", rate: 12.46 },
    { month: "Juni 2020", rate: 20.84 },
    { month: "Juli 2020", rate: 31.65 },
    { month: "Agustus 2020", rate: 39.89 },
    { month: "September 2020", rate: 31.36 },
    { month: "Oktober 2020", rate: 37.95 },
    { month: "November 2020", rate: 42.03 },
    { month: "Desember 2020", rate: 38.39 },
    { month: "Januari 2021", rate: 25.84 },
    { month: "Februari 2021", rate: 34.93 },
    { month: "Maret 2021", rate: 40.97 },
    { month: "April 2021", rate: 41.16 },
    { month: "Mei 2021", rate: 38.29 },
    { month: "Juni 2021", rate: 39.86 },
    { month: "Juli 2021", rate: 29.58 },
    { month: "Agustus 2021", rate: 33.46 },
    { month: "September 2021", rate: 45.82 },
    { month: "Oktober 2021", rate: 52.26 },
    { month: "November 2021", rate: 50.88 },
    { month: "Desember 2021", rate: 47.93 },
    { month: "Januari 2022", rate: 39.02 },
    { month: "Februari 2022", rate: 44.59 },
    { month: "Maret 2022", rate: 51.52 },
    { month: "April 2022", rate: 48.24 },
    { month: "Mei 2022", rate: 46.18 },
    { month: "Juni 2022", rate: 48.77 },
    { month: "Juli 2022", rate: 52.88 },
    { month: "Agustus 2022", rate: 55.48 },
    { month: "September 2022", rate: 58.75 },
    { month: "Oktober 2022", rate: 58.07 },
    { month: "November 2022", rate: 58.74 },
    { month: "Desember 2022", rate: 61.01 },
    { month: "Januari 2023", rate: 49.37 },
    { month: "Februari 2023", rate: 52.92 },
    { month: "Maret 2023", rate: 50.89 },
    { month: "April 2023", rate: 45.45 },
    { month: "Mei 2023", rate: 46.52 },
    { month: "Juni 2023", rate: 50.41 },
    { month: "Juli 2023", rate: 51.78 },
    { month: "Agustus 2023", rate: 56.63 },
    { month: "September 2023", rate: 57.06 },
    { month: "Oktober 2023", rate: 55.45 },
    { month: "November 2023", rate: 58.04 },
    { month: "Desember 2023", rate: 57.65 },
    { month: "Januari 2024", rate: 49.77 },
    { month: "Februari 2024", rate: 51.81 },
    { month: "Maret 2024", rate: 51.98 },
];

const colors = {
    teal: "#00F0B5",
    blue: "#00A0F0",
    orange: "#F0A000",
    cyan: "#00E0F0",
    sky: "#00C0F0",
};
const palette = [
    colors.blue,
    colors.teal,
    colors.orange,
    colors.cyan,
    colors.sky,
];

function wrapLabel(label) {
    const maxLength = 16;
    if (typeof label !== "string" || label.length <= maxLength) {
        return label;
    }
    const words = label.split(" ");
    const lines = [];
    let currentLine = "";
    for (const word of words) {
        if ((currentLine + " " + word).trim().length > maxLength) {
            lines.push(currentLine.trim());
            currentLine = word;
        } else {
            currentLine = (currentLine + " " + word).trim();
        }
    }
    if (currentLine) {
        lines.push(currentLine.trim());
    }
    return lines;
}

const tooltipTitleCallback = (tooltipItems) => {
    const item = tooltipItems[0];
    if (!item) return "";
    let label = item.chart.data.labels[item.dataIndex];
    if (Array.isArray(label)) {
        return label.join(" ");
    }
    return label;
};

const defaultChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: "bottom",
            labels: {
                color: "#374151",
                font: { family: "Inter", size: 12, weight: "600" },
                padding: 20,
            },
        },
        tooltip: {
            enabled: true,
            callbacks: { title: tooltipTitleCallback },
            backgroundColor: "#1f2937",
            titleColor: "#ffffff",
            bodyColor: "#e5e7eb",
            titleFont: { size: 14, family: "Inter", weight: "bold" },
            bodyFont: { size: 12, family: "Inter" },
            padding: 12,
            cornerRadius: 6,
            displayColors: true,
            boxPadding: 4,
        },
    },
    scales: {
        y: {
            beginAtZero: true,
            grid: { color: "#e5e7eb" },
            ticks: {
                color: "#4b5563",
                font: { family: "Inter" },
                callback: function (value) {
                    return value + "%";
                },
            },
        },
        x: {
            grid: { display: false },
            ticks: {
                color: "#4b5563",
                font: { family: "Inter" },
            },
        },
    },
    animation: {
        duration: 1000,
        easing: "easeOutQuart",
    },
};

document.addEventListener("DOMContentLoaded", () => {
    const monthlyLabels = rawData.map((d) => wrapLabel(d.month));
    const monthlyRates = rawData.map((d) => d.rate);

    new Chart(document.getElementById("monthlyTrendChart"), {
        type: "line",
        data: {
            labels: monthlyLabels,
            datasets: [
                {
                    label: "Tingkat Penghunian Kamar (%)",
                    data: monthlyRates,
                    borderColor: colors.blue,
                    backgroundColor: "rgba(0, 160, 240, 0.1)",
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2.5,
                    pointBackgroundColor: colors.blue,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    pointHoverBorderWidth: 3,
                    pointHoverBorderColor: "#ffffff",
                },
            ],
        },
        options: { ...defaultChartOptions },
    });

    const yearlyData = {};
    rawData.forEach((d) => {
        const year = d.month.split(" ")[1];
        if (!yearlyData[year]) {
            yearlyData[year] = { total: 0, count: 0 };
        }
        yearlyData[year].total += d.rate;
        yearlyData[year].count++;
    });

    const annualLabels = Object.keys(yearlyData).filter(
        (year) => year !== "2024"
    );
    const annualAverages = annualLabels.map((year) =>
        (yearlyData[year].total / yearlyData[year].count).toFixed(2)
    );

    new Chart(document.getElementById("annualAverageChart"), {
        type: "bar",
        data: {
            labels: annualLabels,
            datasets: [
                {
                    label: "Rata-rata TPK Tahunan (%)",
                    data: annualAverages,
                    backgroundColor: palette,
                    borderColor: palette,
                    borderWidth: 1,
                    borderRadius: 5,
                    barThickness: "flex",
                    maxBarThickness: 50,
                },
            ],
        },
        options: {
            ...defaultChartOptions,
            indexAxis: "y",
            plugins: {
                ...defaultChartOptions.plugins,
                legend: { display: false },
            },
        },
    });

    const monthlyAverages = {};
    const monthOrder = [
        "Januari",
        "Februari",
        "Maret",
        "April",
        "Mei",
        "Juni",
        "Juli",
        "Agustus",
        "September",
        "Oktober",
        "November",
        "Desember",
    ];
    monthOrder.forEach(
        (m) => (monthlyAverages[m] = { total: 0, count: 0 })
    );

    rawData.forEach((d) => {
        const month = d.month.split(" ")[0];
        if (monthlyAverages[month]) {
            monthlyAverages[month].total += d.rate;
            monthlyAverages[month].count++;
        }
    });

    const seasonalLabels = monthOrder;
    const seasonalData = seasonalLabels.map((m) =>
        monthlyAverages[m].count > 0
            ? (monthlyAverages[m].total / monthlyAverages[m].count).toFixed(2)
            : 0
    );

    new Chart(document.getElementById("seasonalPatternChart"), {
        type: "radar",
        data: {
            labels: seasonalLabels.map(wrapLabel),
            datasets: [
                {
                    label: "Rata-rata TPK Bulanan (%)",
                    data: seasonalData,
                    backgroundColor: "rgba(240, 160, 0, 0.25)",
                    borderColor: colors.orange,
                    pointBackgroundColor: colors.orange,
                    pointBorderColor: "#fff",
                    pointHoverBackgroundColor: "#fff",
                    pointHoverBorderColor: colors.orange,
                    borderWidth: 2,
                },
            ],
        },
        options: {
            ...defaultChartOptions,
            plugins: {
                ...defaultChartOptions.plugins,
                legend: { display: true },
            },
            scales: {
                r: {
                    angleLines: { color: "#e5e7eb" },
                    grid: { color: "#e5e7eb" },
                    pointLabels: {
                        font: { family: "Inter", size: 12, weight: "600" },
                        color: "#374151",
                    },
                    ticks: {
                        backdropColor: "rgba(255, 255, 255, 0.75)",
                        color: "#4b5563",
                        font: { family: "Inter" },
                        callback: function (value) {
                            return value + "%";
                        },
                    },
                    min: 10,
                },
            },
        },
    });
});