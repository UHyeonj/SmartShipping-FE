import { useAtom } from 'jotai';
import {
  schedulePortAtom,
  scheduleDetailAtom,
  scheduleBerthAtom,
} from '../../atoms/schedule';
import { portData } from '../../datas/scheduleDatas';
import SchedulePortDetailBtn from './SchedulePortDetailBtn';

const SchedulePortBerth = () => {
  const [selectedPort] = useAtom(schedulePortAtom);
  const [selectedDetail] = useAtom(scheduleDetailAtom);
  const [selectedBerth, setSelectedBerth] = useAtom(scheduleBerthAtom);

  const portDetails = portData
    .find(port => port.name === selectedPort)
    ?.details?.find(detail => detail.name === selectedDetail);

  const handleClick = (name: string) => {
    setSelectedBerth(name);
  };

  return (
    <div className="flex gap-3 mt-5">
      {portDetails?.berths?.map(berth => (
        <SchedulePortDetailBtn
          name={berth}
          clickEvent={handleClick}
          isSelected={selectedBerth}
          key={berth}
        />
      ))}
    </div>
  );
};

export default SchedulePortBerth;
