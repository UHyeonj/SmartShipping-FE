import { useState, useEffect } from 'react';
import NavBarLogo from './NavBarLogo';
import NavBtnSector from './NavBtnSector';

const MainNavBar = () => {
  //스크롤인지 확인
  const [isScrolled, setIsScrolled] = useState(true);
  //마직막 위치 저장
  const [lastScrollY, setLastScrollY] = useState(0);

  //스크롤 이벤트 감지
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY) {
        setIsScrolled(false);
      } else {
        setIsScrolled(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed flex justify-between items-center top-0 left-0 w-full h-16 px-52 border-b border-gray-200 bg-white z-50 transition-transform duration-300 ${
        isScrolled ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* 네브바 내용 */}
      <NavBarLogo />
      <NavBtnSector />
    </nav>
  );
};

export default MainNavBar;
