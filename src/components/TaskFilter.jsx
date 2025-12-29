export default function TaskFilter({ status, setStatus, sort, setSort }) {
  return (
    <div className="flex gap-2 items-center">
      <label className="flex-1">
        <div className="text-sm">Status</div>
        <select
          className="border w-full p-2 rounded-md"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Done">Done</option>
        </select>
      </label>

      <label className="w-36">
        <div className="text-sm">Sort</div>
        <select
          className="border w-full p-2 rounded-md"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="date">Date</option>
          <option value="title">Title</option>
        </select>
      </label>
    </div>
  );
}
