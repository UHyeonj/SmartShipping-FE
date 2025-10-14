import { useAtom } from 'jotai';
import { schedulePortAtom } from '../../atoms/schedule';
import { portData } from '../../datas/scheduleDatas';
import SchedulePortDetailBtn from './SchedulePortDetailBtn';

const SchedulePortDetails = () => {
  const [selectedPort] = useAtom(schedulePortAtom);

  const portDetails = portData.find(port => port.name === selectedPort);

  return (
    <div className="flex gap-3 mt-5">
      {portDetails?.details?.map(detail => (
        <SchedulePortDetailBtn name={detail.name} key={detail.name} />
      ))}
    </div>
  );
};

export default SchedulePortDetails;
