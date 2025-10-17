const ScheduleItem = ({ name, date }: { name: string; date: string }) => {
  return (
    <div className="bg-gradient-to-l from-indigo-500/80 to-indigo-500/80 rounded-[10px] border border-gray-200">
      <span>{name}</span>
      <span>{date}</span>
    </div>
  );
};

export default ScheduleItem;
