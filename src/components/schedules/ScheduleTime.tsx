const ScheduleTime = ({ time, color }: { time: string; color: string }) => {
  return (
    <div
      className={`h-11 text-zinc-900/60 text-base font-medium flex items-center justify-center ${color}`}
    >
      {time}
    </div>
  );
};

export default ScheduleTime;
