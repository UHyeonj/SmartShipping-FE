import inctUploadIcon from '../../assets/scehduleAssets/ictUploadIcon.svg';

const ScheduleUploadBtn = () => {
  return (
    <button className="px-3.5 py-2 bg-indigo-100 rounded-[60px] flex justify-center items-center gap-1 hover:cursor-pointer">
      <img src={inctUploadIcon} alt="Upload" />
      <span className="text-indigo-500 text-sm font-semibold">
        신규 파일 업로드
      </span>
    </button>
  );
};

export default ScheduleUploadBtn;
