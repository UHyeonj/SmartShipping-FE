export interface navBtnProps {
  title: string;
  clickEvent?: () => void;
}

const NavBtn = ({ title, clickEvent }: navBtnProps) => {
  return (
    <div
      className="text-center mt-1 justify-start text-neutral-300 text-lg font-medium hover:cursor-pointer"
      onClick={clickEvent}
    >
      {title}
    </div>
  );
};
export default NavBtn;
