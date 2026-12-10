import React, { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import { mockMarketData, DHAKA_AREAS } from '../data/mockData';
import './MarketDashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const MarketDashboard = () => {
  const [selectedSource, setSelectedSource] = useState('all');
  const [selectedAreaFilter, setSelectedAreaFilter] = useState('all');
  const [selectedBedroomFilter, setSelectedBedroomFilter] = useState('all');

  const { summary } = mockMarketData;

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
          label: 'Average Rent (BDT/month)',
          data,
          backgroundColor: '#1d4ed8',
          borderRadius: 3
        }
      ]
    };
  }, [selectedAreaFilter]);

  const bedroomChartData = useMemo(() => {
    return {
      labels: mockMarketData.avgRentByBedrooms.labels,
      datasets: [
        {
          label: 'Average Rent by Bedrooms (BDT/month)',
          data: mockMarketData.avgRentByBedrooms.data,
          backgroundColor: '#475569',
          borderRadius: 3
        }
      ]
    };
  }, []);

  const groupedComparisonData = useMemo(() => {
    return {
      labels: mockMarketData.websiteComparison.areas,
      datasets: [
        {
          label: 'Bikroy.com',
          data: mockMarketData.websiteComparison.bikroy,
          backgroundColor: '#2563eb'
        },
        {
          label: 'bdHousing.com',
          data: mockMarketData.websiteComparison.bdHousing,
          backgroundColor: '#16a34a'
        },
        {
          label: 'Rents.com.bd',
          data: mockMarketData.websiteComparison.rentsBd,
          backgroundColor: '#d97706'
        }
      ]
    };
  }, []);

  const doughnutWebsiteData = useMemo(() => {
    return {
      labels: mockMarketData.listingsPerWebsite.labels,
      datasets: [
        {
          data: mockMarketData.listingsPerWebsite.data,
          backgroundColor: ['#2563eb', '#16a34a', '#d97706'],
          borderWidth: 1,
          borderColor: '#ffffff'
        }
      ]
    };
  }, []);

  const doughnutFurnishedData = useMemo(() => {
    return {
      labels: mockMarketData.furnishedVsUnfurnished.labels,
      datasets: [
        {
          data: mockMarketData.furnishedVsUnfurnished.data,
          backgroundColor: ['#1d4ed8', '#f59e0b', '#6b7280'],
          borderWidth: 1,
          borderColor: '#ffffff'
        }
      ]
    };
  }, []);

  const rentTrendData = useMemo(() => {
    return {
      labels: mockMarketData.rentTrendOverTime.labels,
      datasets: [
        {
          label: 'Dhaka Average Rent (BDT)',
          data: mockMarketData.rentTrendOverTime.data,
          borderColor: '#1d4ed8',
          backgroundColor: 'rgba(29, 78, 216, 0.08)',
          fill: true,
          tension: 0.25,
          pointRadius: 4
        }
      ]
    };
  }, []);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      }
    },
    scales: {
      y: { beginAtZero: true },
      x: { grid: { display: false } }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' }
    }
  };

  return (
    <div className="market-dashboard-page">
      <div className="container">
        <div className="market-page-top">
          <h1>Dhaka Market Rent Trends</h1>
          <p className="text-muted">
            Rental price comparison from Bikroy.com, bdHousing.com, and Rents.com.bd (updated {summary.lastUpdated}).
          </p>
        </div>

        {/* Summary Stats */}
        <div className="market-summary-grid">
          <div className="market-stat-box">
            <span className="summary-lbl">Total Listings Checked</span>
            <strong className="summary-val">{summary.totalScrapedListings.toLocaleString()}</strong>
          </div>
          <div className="market-stat-box">
            <span className="summary-lbl">Dhaka Average Rent</span>
            <strong className="summary-val">৳ {summary.averageDhakaRent.toLocaleString()}/mo</strong>
          </div>
          <div className="market-stat-box">
            <span className="summary-lbl">Lowest Average Area</span>
            <strong className="summary-val">{summary.cheapestArea}</strong>
          </div>
          <div className="market-stat-box">
            <span className="summary-lbl">Highest Average Area</span>
            <strong className="summary-val">{summary.mostExpensiveArea}</strong>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="market-filters-card card">
          <div className="filter-select-group">
            <label className="filter-caption">Website:</label>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="market-select"
            >
              <option value="all">All Websites</option>
              <option value="bikroy">Bikroy.com</option>
              <option value="bdhousing">bdHousing.com</option>
              <option value="rents">Rents.com.bd</option>
            </select>
          </div>

          <div className="filter-select-group">
            <label className="filter-caption">Area:</label>
            <select
              value={selectedAreaFilter}
              onChange={(e) => setSelectedAreaFilter(e.target.value)}
              className="market-select"
            >
              <option value="all">All Areas</option>
              {DHAKA_AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          <div className="filter-select-group">
            <label className="filter-caption">Bedrooms:</label>
            <select
              value={selectedBedroomFilter}
              onChange={(e) => setSelectedBedroomFilter(e.target.value)}
              className="market-select"
            >
              <option value="all">All Bedrooms</option>
              <option value="1">1 Bed</option>
              <option value="2">2 Beds</option>
              <option value="3">3 Beds</option>
              <option value="4">4+ Beds</option>
            </select>
          </div>
        </div>

        {/* Charts */}
        <div className="charts-grid-stack">
          <div className="card chart-card">
            <h3 className="chart-title">Average Rent by Neighborhood (BDT)</h3>
            <div className="chart-canvas-container">
              <Bar data={areaChartData} options={chartOptions} />
            </div>
          </div>

          <div className="card chart-card">
            <h3 className="chart-title">Average Rent by Bedroom Count (BDT)</h3>
            <div className="chart-canvas-container">
              <Bar data={bedroomChartData} options={chartOptions} />
            </div>
          </div>

          <div className="card chart-card full-span">
            <h3 className="chart-title">Rent Comparison Across Websites</h3>
            <div className="chart-canvas-container" style={{ height: '320px' }}>
              <Bar data={groupedComparisonData} options={chartOptions} />
            </div>
          </div>

          <div className="card chart-card">
            <h3 className="chart-title">Listings per Website</h3>
            <div className="chart-canvas-container" style={{ height: '250px' }}>
              <Doughnut data={doughnutWebsiteData} options={doughnutOptions} />
            </div>
          </div>

          <div className="card chart-card">
            <h3 className="chart-title">Furnishing Breakdown</h3>
            <div className="chart-canvas-container" style={{ height: '250px' }}>
              <Doughnut data={doughnutFurnishedData} options={doughnutOptions} />
            </div>
          </div>

          <div className="card chart-card full-span">
            <h3 className="chart-title">Average Rent Over Time (May - Oct 2026)</h3>
            <div className="chart-canvas-container" style={{ height: '280px' }}>
              <Line data={rentTrendData} options={chartOptions} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDashboard;
