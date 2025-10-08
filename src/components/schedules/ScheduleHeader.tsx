import ScheduleHeaderTitle from './ScheduleHeaderTitle';
import ScheduleUploadBtn from './ScheduleUploadBtn';

const ScheduleHeader = () => {
  return (
    <section className="flex justify-between items-center">
      <div className="flex gap-5">
        <ScheduleHeaderTitle title="스케줄 조회하기" />
        <ScheduleUploadBtn />
      </div>
    </section>
  );
};

export default ScheduleHeader;
