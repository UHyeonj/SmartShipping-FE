import { useAtom } from 'jotai';
import {
  schedulePortAtom,
  scheduleDetailAtom,
  scheduleBerthAtom,
} from '../../atoms/schedule';
import { portData } from '../../datas/scheduleDatas';
import SchedulePortDetailBtn from './SchedulePortDetailBtn';

const SchedulePortDetails = () => {
  const [selectedPort] = useAtom(schedulePortAtom);
  const [selectedDetail, setSelectedDetail] = useAtom(scheduleDetailAtom);
  const [, setSelectedBerth] = useAtom(scheduleBerthAtom);

  const portDetails = portData.find(port => port.name === selectedPort);

  const handleClick = (name: string) => {
    setSelectedDetail(name);
    setSelectedBerth('');
  };

  return (
    <div className="flex gap-3 mt-5">
      {portDetails?.details?.map(detail => (
        <SchedulePortDetailBtn
          name={detail.name}
          clickEvent={handleClick}
          isSelected={selectedDetail}
          key={detail.name}
        />
      ))}
    </div>
  );
};

export default SchedulePortDetails;
