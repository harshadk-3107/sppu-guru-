
import React from 'react';
import { BRANCHES, YEARS } from '../constants';
import type { UserContext } from '../types';

interface ControlPanelProps {
  userContext: UserContext;
  setUserContext: React.Dispatch<React.SetStateAction<UserContext>>;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ userContext, setUserContext }) => {
  const handleBranchChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUserContext(prev => ({ ...prev, branch: e.target.value }));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setUserContext(prev => ({ ...prev, year: e.target.value }));
  };

  return (
    <div className="bg-slate-800 p-4 rounded-lg shadow-md mb-6 border border-slate-700">
      <h2 className="text-lg font-semibold text-white mb-3">Set Your Context</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="branch-select" className="block text-sm font-medium text-slate-300 mb-1">Branch</label>
          <select
            id="branch-select"
            value={userContext.branch}
            onChange={handleBranchChange}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          >
            {BRANCHES.map(branch => (
              <option key={branch} value={branch}>{branch}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="year-select" className="block text-sm font-medium text-slate-300 mb-1">Year</label>
          <select
            id="year-select"
            value={userContext.year}
            onChange={handleYearChange}
            className="w-full bg-slate-700 border border-slate-600 text-white rounded-md p-2 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
          >
            {YEARS.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
