const Pagination = ({ currentPage, totalPages, onPageChange, usersPerPage, onUsersPerPageChange }) => {
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) pageNumbers.push(i);

  return (
    <div className="pagination" style={{ marginTop: "10px" }}>
      <span>Show </span>
      <select value={usersPerPage} onChange={(e) => onUsersPerPageChange(Number(e.target.value))}>
        {[10, 25, 50, 100].map(n => <option key={n} value={n}>{n}</option>)}
      </select>
      <span> entries</span>
      <div style={{ marginTop: "5px" }}>
        {pageNumbers.map(n => (
          <button
            key={n}
            onClick={() => onPageChange(n)}
            className={n === currentPage ? "active" : ""}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Pagination;


