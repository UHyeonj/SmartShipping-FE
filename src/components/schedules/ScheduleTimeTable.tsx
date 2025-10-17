import ScheduleTime from './ScheduleTime';
import ScheduleTimeTableLine from './ScheduleTimeTableLine';
import { times } from '../../datas/scheduleDatas';

const ScheduleTimeTable = () => {
  return (
    <div className="flex flex-col h-full relative">
      <div className="h-11 w-22"></div>
      {times.map((time, index) => (
        <ScheduleTime
          key={time}
          time={time}
          color={`${index % 2 === 0 ? 'bg-neutral-100/90' : 'bg-white'} w-22`}
        />
      ))}
      <ScheduleTimeTableLine />
    </div>
  );
};

export default ScheduleTimeTable;
