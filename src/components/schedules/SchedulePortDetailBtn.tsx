import { useAtom } from 'jotai';
import { scheduleDetailAtom } from '../../atoms/schedule';

const SchedulePortDetailBtn = ({ name }: { name: string }) => {
  const [selectedDetail, setSelectedDetail] = useAtom(scheduleDetailAtom);

  const handleClick = () => {
    setSelectedDetail(name);
  };

  return (
    <button
      className={`hover:cursor-pointer inline-flex justify-center items-center overflow-hidden outline-[0.76px] outline-offset-[-0.76px] px-3 py-1.5 rounded-lg shadow-[0.15243610739707947px_0.2286541610956192px_1.5243611335754395px_0px_rgba(44,45,56,0.08)] ${selectedDetail === name ? 'bg-gradient-to-br from-indigo-500 to-indigo-500 outline-indigo-500 text-white text-base font-semibold' : 'bg-white outline-gray-800/20 text-gray-800/90 text-base font-medium'}`}
      onClick={handleClick}
    >
      {name}
    </button>
  );
};

export default SchedulePortDetailBtn;
