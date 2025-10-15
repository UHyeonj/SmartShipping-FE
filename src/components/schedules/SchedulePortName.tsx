import { useAtom } from 'jotai';
import {
  schedulePortAtom,
  scheduleDetailAtom,
  scheduleBerthAtom,
} from '../../atoms/schedule';

const SchedulePortName = ({ name }: { name: string }) => {
  const [selectedPort, setSelectedPort] = useAtom(schedulePortAtom);
  const [, setSelectedDetail] = useAtom(scheduleDetailAtom);
  const [, setSelectedBerth] = useAtom(scheduleBerthAtom);

  return (
    <div
      onClick={() => {
        setSelectedPort(name);
        setSelectedDetail('');
        setSelectedBerth('');
      }}
      className={`cursor-pointer text-xl font-medium ${selectedPort === name ? 'text-indigo-500 font-bold' : 'text-neutral-300'}`}
    >
      {name}
    </div>
  );
};

export default SchedulePortName;
