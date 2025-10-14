import { useAtom } from 'jotai';
import { scheduleDateAtom } from '../../atoms/schedule';
import DatePicker from 'react-datepicker';
import ScheduleDateInput from './ScheduleDateInput';
import ictCalendarIcon from '../../assets/scehduleAssets/ictCalendarIcon.svg';
import ictBarIcon from '../../assets/scehduleAssets/ictBarIcon.svg';
import 'react-datepicker/dist/react-datepicker.css';

const ScheduleCalendar = () => {
  const [dateRange, setDateRange] = useAtom(scheduleDateAtom);
  const { startDate, endDate } = dateRange;

  return (
    <form className="flex items-center hover:cursor-pointer">
      <DatePicker
        selectsRange
        startDate={startDate}
        endDate={endDate}
        onChange={update => {
          if (update) {
            const [start, end] = update;
            setDateRange({ startDate: start, endDate: end });
          }
        }}
        dateFormat="yyyy-MM-dd"
        customInput={<img src={ictCalendarIcon} alt="캘린더 아이콘" />}
      />
      <div className="flex gap-2 ml-3">
        {startDate && endDate && <ScheduleDateInput date={startDate} />}
        {startDate && endDate && <img src={ictBarIcon} alt="바 아이콘" />}
        {startDate && endDate && <ScheduleDateInput date={endDate} />}
      </div>
    </form>
  );
};

export default ScheduleCalendar;
