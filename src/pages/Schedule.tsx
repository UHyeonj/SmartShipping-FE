import ScheduleHeader from '../components/schedules/ScheduleHeader';
import SchedulePorts from '../components/schedules/SchedulePorts';

const Schedule = () => {
  return (
    <div className="flex flex-col px-52 mt-16">
      <ScheduleHeader />
      <SchedulePorts />
    </div>
  );
};

export default Schedule;
