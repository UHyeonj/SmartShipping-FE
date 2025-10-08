import NavBtn from './NavBtn';
import ictNotificationIcon from '../../assets/navAssets/ictNotificationIcon.svg';

const NavBtnSector = () => {
  return (
    <section className="flex gap-24 items-center">
      <div className="flex gap-10">
        <NavBtn title="일정조회" clickEvent={() => {}} />
        <NavBtn title="수정사항" clickEvent={() => {}} />
      </div>
      <div className="flex items-center gap-4">
        <img
          className="mt-0.5 min-w-6 min-h-6 overflow-hidden hover:cursor-pointer"
          src={ictNotificationIcon}
          alt="알림 아이콘"
        />
        <div className="min-w-6 min-h-6 relative bg-gray-200 rounded-xl border-[1.20px] border-neutral-300 hover:cursor-pointer" />
      </div>
    </section>
  );
};
export default NavBtnSector;
