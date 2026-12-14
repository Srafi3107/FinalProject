import React, { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { mockMarketData, DHAKA_AREAS } from '../data/mockData';
import './MarketDashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const MarketDashboard = () => {
  const [selectedAreaFilter, setSelectedAreaFilter] = useState('all');

  const areaChartData = useMemo(() => {
    let labels = [...mockMarketData.avgRentByArea.labels];
    let data = [...mockMarketData.avgRentByArea.data];

    if (selectedAreaFilter !== 'all') {
      const idx = labels.indexOf(selectedAreaFilter);
      if (idx !== -1) {
        labels = [labels[idx]];
        data = [data[idx]];
      }
    }

    return {
      labels,
      datasets: [
        {
          label: 'Average Monthly Rent (৳)',
          data,
          backgroundColor: '#0f766e'
        }
      ]
    };
  }, [selectedAreaFilter]);

  const groupedComparisonData = useMemo(() => {
    return {
      labels: mockMarketData.websiteComparison.areas,
      datasets: [
        {
          label: 'Bikroy.com',
          data: mockMarketData.websiteComparison.bikroy,
          backgroundColor: '#0f766e'
        },
        {
          label: 'BDhousing.com',
          data: mockMarketData.websiteComparison.bdHousing,
          backgroundColor: '#ea580c'
        },
        {
          label: 'TheTolet.com',
          data: mockMarketData.websiteComparison.theTolet,
          backgroundColor: '#0284c7'
        }
      ]
    };
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true }
    }
  };

  return (
    <div className="market-dashboard-page">
      <div className="container">
        <div className="market-top-bar">
          <div>
            <h1>Bangladesh Rent Market Data</h1>
            <p className="text-muted">
              Typical monthly rent ranges based on Bikroy.com, BDhousing.com, and TheTolet.com.
            </p>
          </div>

          <select
            value={selectedAreaFilter}
            onChange={(e) => setSelectedAreaFilter(e.target.value)}
            className="market-area-select"
          >
            <option value="all">All Areas</option>
            {DHAKA_AREAS.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        {/* Clean HTML Table of Real Rent Ranges */}
        <div className="market-table-wrap">
          <table className="market-simple-table">
            <thead>
              <tr>
                <th>Area</th>
                <th>Single Room / Sublet</th>
                <th>2-Bed Flat</th>
                <th>3-Bed Flat</th>
                <th>Source</th>
              </tr>
            </thead>
            <tbody>
              {mockMarketData.areaTable
                .filter((row) => selectedAreaFilter === 'all' || row.area.includes(selectedAreaFilter))
                .map((row) => (
                  <tr key={row.area}>
                    <td><strong>{row.area}</strong></td>
                    <td>{row.sublet}</td>
                    <td>{row.twoBed}</td>
                    <td>{row.threeBed}</td>
                    <td className="text-muted">{row.source}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* Two Simple Charts */}
        <div className="market-charts-two">
          <div className="market-chart-box">
            <h3>Average Rent by Area (৳ / month)</h3>
            <div className="chart-canvas-wrap">
              <Bar data={areaChartData} options={chartOptions} />
            </div>
          </div>

          <div className="market-chart-box">
            <h3>Comparison Across Websites (৳ / month)</h3>
            <div className="chart-canvas-wrap">
              <Bar data={groupedComparisonData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDashboard;
