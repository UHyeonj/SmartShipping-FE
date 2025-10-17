import ScheduleTime from './ScheduleTime';
import ScheduleTimeTableLine from './ScheduleTimeTableLine';
import { times } from '../../datas/scheduleDatas';

const ScheduleDateList = ({
  date,
  length,
}: {
  date: string;
  length: number;
}) => {
  const getWidthClass = (length: number) => {
    if (length >= 5) return 'w-44'; // 5 이상이면 고정
    if (length === 4) return 'w-1/4';
    if (length === 3) return 'w-1/3';
    if (length === 2) return 'w-1/2';
    return 'w-full'; // 1개면 전체
  };

  return (
    <div className={`flex flex-col h-full relative ${getWidthClass(length)}`}>
      <div className="h-11 text-neutral-600 text-base font-medium w-full">
        {date}
      </div>
      {times.map((time, index) => (
        <ScheduleTime
          key={time}
          time={''}
          color={
            index % 2 === 0 ? 'bg-neutral-100/90 w-full' : 'bg-white w-full'
          }
        />
      ))}
      <ScheduleTimeTableLine />
    </div>
  );
};

export default ScheduleDateList;
