function ActivityItem({ activity, onDelete }) {
  return (
    <li>
      {activity}
      <button onClick={onDelete}>Hapus</button>
    </li>
  );
}

export default ActivityItem;