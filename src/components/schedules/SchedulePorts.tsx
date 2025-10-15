import SchedulePortName from './SchedulePortName';
import SchedulePortDetails from './SchedulePortDetails';
import SchedulePortBerth from './SchedulePortBerth';
import { portData } from '../../datas/scheduleDatas';

const SchedulePorts = () => {
  return (
    <div>
      <div className="flex gap-8 mt-10">
        {portData.map(port => (
          <SchedulePortName name={port.name} key={port.name} />
        ))}
      </div>
      <div className="mt-5 w-full h-[1px] bg-gray-200" />
      <SchedulePortDetails />
      <SchedulePortBerth />
    </div>
  );
};

export default SchedulePorts;
