import ScheduleTimeTable from './ScheduleTimeTable';
import ScheduleDateList from './ShceduleDateList';

const ScheduleLists = () => {
  return (
    <div className="flex mt-18 mb-40">
      <ScheduleTimeTable />
      {/* 시간표 리스트 컴포넌트 추가 */}
      <div className="flex w-full overflow-x-scroll whitespace-nowrap">
        <ScheduleDateList date="2025-09-27" length={3} />
        <ScheduleDateList date="2025-09-29" length={3} />
        <ScheduleDateList date="2025-10-01" length={3} />
      </div>
    </div>
  );
};

export default ScheduleLists;
