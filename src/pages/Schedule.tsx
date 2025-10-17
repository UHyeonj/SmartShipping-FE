import ScheduleHeader from '../components/schedules/ScheduleHeader';
import SchedulePorts from '../components/schedules/SchedulePorts';
import ScheduleLists from '../components/schedules/ScheduleLists';

const Schedule = () => {
  return (
    <div className="flex flex-col px-52 mt-16">
      <ScheduleHeader />
      <SchedulePorts />
      <ScheduleLists />
    </div>
  );
};

export default Schedule;
