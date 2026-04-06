export default function DataCard({ title, onRefresh, loading, error, children }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">{title}</h2>
        <button 
          className="btn-refresh" 
          onClick={onRefresh} 
          disabled={loading}
        >
          {loading ? '...' : 'Refresh'}
        </button>
      </div>
      
      <div className="data-content">
        {loading && <p className="loading-msg">Loading data...</p>}
        {!loading && error && <p className="error-msg">{error}</p>}
        {!loading && !error && children}
      </div>
    </div>
  );
}
