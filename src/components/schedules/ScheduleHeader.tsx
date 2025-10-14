import ScheduleHeaderTitle from './ScheduleHeaderTitle';
import ScheduleUploadBtn from './ScheduleUploadBtn';
import ScheduleCalendar from './ScheduleCanlender';

const ScheduleHeader = () => {
  return (
    <section className="w-full flex justify-between items-center">
      <div className="flex gap-5">
        <ScheduleHeaderTitle title="스케줄 조회하기" />
        <ScheduleUploadBtn />
      </div>
      <div>
        <ScheduleCalendar />
      </div>
    </section>
  );
};

export default ScheduleHeader;
