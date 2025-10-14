const ScheduleDateInput = ({ date }: { date: Date }) => {
  return (
    <div className="px-5 py-2.5 bg-neutral-100 rounded-md outline-1 outline-offset-[-1px] outline-gray-200">
      {date.toLocaleDateString()}
    </div>
  );
};

export default ScheduleDateInput;
