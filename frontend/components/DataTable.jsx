'use client'
import { useState, useMemo } from 'react';

export default function DataTable() {
  const dummyData = [
    { id: 13857, lat: 12.3, lon: 45.6, date: "2023-03-01", salinity: 35, temperature: 18, pressure: 1013, n_profiles: 12 },
    { id: 13858, lat: -8.2, lon: 78.5, date: "2023-03-05", salinity: 34, temperature: 20, pressure: 1012, n_profiles: 15 },
    { id: 13859, lat: 25.4, lon: -120.8, date: "2023-03-08", salinity: 36, temperature: 16, pressure: 1010, n_profiles: 8 },
    { id: 13860, lat: 35.1, lon: 139.7, date: "2023-03-12", salinity: 33, temperature: 22, pressure: 1015, n_profiles: 20 },
    { id: 13861, lat: -15.6, lon: 68.2, date: "2023-03-15", salinity: 34, temperature: 19, pressure: 1011, n_profiles: 10 },
    { id: 13862, lat: 51.5, lon: -0.1, date: "2023-03-18", salinity: 35, temperature: 17, pressure: 1014, n_profiles: 18 },
    { id: 13863, lat: 40.7, lon: -74.0, date: "2023-03-22", salinity: 36, temperature: 15, pressure: 1012, n_profiles: 13 },
    { id: 13864, lat: -33.9, lon: 18.4, date: "2023-03-25", salinity: 34, temperature: 21, pressure: 1010, n_profiles: 9 },
    { id: 13865, lat: 55.8, lon: 37.6, date: "2023-03-28", salinity: 35, temperature: 16, pressure: 1013, n_profiles: 11 },
    { id: 13866, lat: 1.3, lon: 103.8, date: "2023-04-02", salinity: 33, temperature: 23, pressure: 1015, n_profiles: 14 },
    { id: 13867, lat: -22.9, lon: -43.2, date: "2023-04-05", salinity: 36, temperature: 18, pressure: 1012, n_profiles: 10 },
    { id: 13868, lat: 37.8, lon: -122.4, date: "2023-04-08", salinity: 35, temperature: 19, pressure: 1011, n_profiles: 12 },
    { id: 13869, lat: 48.9, lon: 2.3, date: "2023-04-12", salinity: 34, temperature: 20, pressure: 1014, n_profiles: 15 },
    { id: 13870, lat: -37.8, lon: 144.9, date: "2023-04-15", salinity: 33, temperature: 22, pressure: 1013, n_profiles: 16 },
    { id: 13871, lat: 19.4, lon: -99.1, date: "2023-04-18", salinity: 35, temperature: 17, pressure: 1012, n_profiles: 11 },
    { id: 13872, lat: 10.1, lon: 60.2, date: "2023-04-20", salinity: 34, temperature: 21, pressure: 1010, n_profiles: 9 },
    { id: 13873, lat: -5.2, lon: 120.5, date: "2023-04-22", salinity: 36, temperature: 19, pressure: 1013, n_profiles: 14 },
    { id: 13874, lat: 30.4, lon: -90.8, date: "2023-04-25", salinity: 35, temperature: 18, pressure: 1011, n_profiles: 13 },
    { id: 13875, lat: 42.1, lon: 130.7, date: "2023-04-28", salinity: 33, temperature: 20, pressure: 1012, n_profiles: 12 },
    { id: 13876, lat: -12.6, lon: 70.2, date: "2023-05-01", salinity: 34, temperature: 22, pressure: 1014, n_profiles: 17 },
    { id: 13877, lat: 50.5, lon: -1.1, date: "2023-05-03", salinity: 35, temperature: 16, pressure: 1010, n_profiles: 15 },
    { id: 13878, lat: 41.7, lon: -73.0, date: "2023-05-05", salinity: 36, temperature: 19, pressure: 1013, n_profiles: 14 },
    { id: 13879, lat: -30.9, lon: 20.4, date: "2023-05-08", salinity: 33, temperature: 21, pressure: 1015, n_profiles: 10 },
    { id: 13880, lat: 54.8, lon: 36.6, date: "2023-05-10", salinity: 34, temperature: 18, pressure: 1011, n_profiles: 12 },
    { id: 13881, lat: 2.3, lon: 100.8, date: "2023-05-12", salinity: 35, temperature: 20, pressure: 1012, n_profiles: 13 },
  ];
  

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [searchId, setSearchId] = useState('');

  const sortedFilteredData = useMemo(() => {
    let filtered = [...dummyData];
    if (searchId.trim() !== '') {
      filtered = filtered.filter(row => row.id.toLowerCase().includes(searchId.toLowerCase()));
    }
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aVal = a[sortConfig.key];
        let bVal = b[sortConfig.key];
        if (sortConfig.key === 'date') {
          aVal = new Date(aVal).getTime();
          bVal = new Date(bVal).getTime();
        }
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }, [dummyData, searchId, sortConfig]);

  const totalPages = Math.ceil(sortedFilteredData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const currentData = sortedFilteredData.slice(startIndex, endIndex);

  const goToPage = (page) => setCurrentPage(page);
  const goToPrevious = () => currentPage > 1 && setCurrentPage(currentPage - 1);
  const goToNext = () => currentPage < totalPages && setCurrentPage(currentPage + 1);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
        <h3 className="text-lg font-semibold text-gray-700">Ocean Data Records</h3>
        <input
          type="text"
          placeholder="Search by Float ID..."
          value={searchId}
          onChange={(e) => { setSearchId(e.target.value); setCurrentPage(1); }}
          className="px-3 py-2 text-sm border rounded-lg bg-white"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-blue-50 border-b-2 border-blue-200">
            <tr>
              {["id", "lat", "lon", "date", "salinity", "temperature", "pressure", "n_profiles"].map((key) => (
                <th
                  key={key}
                  onClick={() => requestSort(key)}
                  className="px-6 py-4 text-sm font-semibold text-blue-900 uppercase tracking-wider cursor-pointer select-none hover:text-blue-700"
                >
                  {key === "id" ? "Float ID" : key.charAt(0).toUpperCase() + key.slice(1)}
                  {sortConfig.key === key && <span className="ml-1">{sortConfig.direction === "asc" ? "▲" : "▼"}</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {currentData.map((row, i) => (
              <tr key={i} className="hover:bg-blue-50 transition-colors duration-150">
                <td className="px-6 py-4">{row.id}</td>
                <td className="px-6 py-4">{row.lat}°</td>
                <td className="px-6 py-4">{row.lon}°</td>
                <td className="px-6 py-4">{row.date}</td>
                <td className="px-6 py-4">{row.salinity}</td>
                <td className="px-6 py-4">{row.temperature}</td>
                <td className="px-6 py-4">{row.pressure}</td>
                <td className="px-6 py-4">{row.n_profiles}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="bg-blue-50 border-t border-blue-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-sm text-blue-700">
            Showing {startIndex + 1} to {Math.min(endIndex, sortedFilteredData.length)} of {sortedFilteredData.length} results
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={goToPrevious} disabled={currentPage === 1}
              className={`px-3 py-2 text-sm rounded-lg ${
                currentPage === 1 ? 'bg-gray-100 text-gray-400' : 'bg-white text-blue-700 hover:bg-blue-100 border border-blue-200'
              }`}>
              Previous
            </button>
            {[...Array(totalPages)].map((_, index) => {
              const page = index + 1;
              return (
                <button key={page} onClick={() => goToPage(page)}
                  className={`px-3 py-2 text-sm rounded-lg ${
                    currentPage === page ? 'bg-blue-700 text-white' : 'bg-white text-blue-700 hover:bg-blue-100 border border-blue-200'
                  }`}>
                  {page}
                </button>
              );
            })}
            <button onClick={goToNext} disabled={currentPage === totalPages}
              className={`px-3 py-2 text-sm rounded-lg ${
                currentPage === totalPages ? 'bg-gray-100 text-gray-400' : 'bg-white text-blue-700 hover:bg-blue-100 border border-blue-200'
              }`}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
