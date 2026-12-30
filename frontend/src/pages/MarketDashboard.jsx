import React, { useState, useEffect, useMemo } from 'react';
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
import { DHAKA_AREAS } from '../constants/areas';
import { marketService } from '../services/marketService';
import './MarketDashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const SOURCE_COLORS = ['#0f766e', '#ea580c', '#0284c7', '#7c3aed'];

const MarketDashboard = () => {
  const [selectedAreaFilter, setSelectedAreaFilter] = useState('all');
  const [marketData, setMarketData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const loadMarket = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data } = await marketService.getMarketData({
          area: selectedAreaFilter
        });
        if (active) setMarketData(data);
      } catch (err) {
        if (active) setError(err.response?.data?.message || 'Could not load market rent data.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadMarket();
    return () => { active = false; };
  }, [selectedAreaFilter]);

  const areaChartData = useMemo(() => {
    const labels = marketData?.avgRentByArea?.labels || [];
    const data = marketData?.avgRentByArea?.data || [];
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
  }, [marketData]);

  const groupedComparisonData = useMemo(() => {
    const labels = marketData?.websiteComparison?.areas || [];
    const series = marketData?.websiteComparison?.series || [];
    return {
      labels,
      datasets: series.map((s, idx) => ({
        label: s.source,
        data: s.data,
        backgroundColor: SOURCE_COLORS[idx % SOURCE_COLORS.length]
      }))
    };
  }, [marketData]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { beginAtZero: true }
    }
  };

  const areaTable = marketData?.areaTable || [];

  return (
    <div className="market-dashboard-page">
      <div className="container">
        <div className="market-top-bar">
          <div>
            <h1>Bangladesh Rent Market Data</h1>
            <p className="text-muted">
              Monthly rent averages calculated from database records ({marketData?.summary?.totalListings ?? 0} entries).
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

        {loading ? (
          <div style={{ padding: '2rem 0', color: 'var(--text-muted)' }}>Loading market data...</div>
        ) : error ? (
          <div style={{ padding: '2rem 0', color: '#b91c1c' }}>{error}</div>
        ) : areaTable.length === 0 ? (
          <div style={{ padding: '2rem 0', color: 'var(--text-muted)' }}>
            No market rent records found for this area.
          </div>
        ) : (
          <>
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
                  {areaTable.map((row) => (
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
          </>
        )}
      </div>
    </div>
  );
};

export default MarketDashboard;
