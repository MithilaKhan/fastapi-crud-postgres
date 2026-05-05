import React from 'react';

const Toolbar = ({ totalCount, filter, setFilter }) => {
  return (
    <div className="stats">
      <div className="chip">Total: {totalCount}</div>
      <div className="search">
        <input
          type="text"
          placeholder="Search by id, name or description..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Toolbar;
