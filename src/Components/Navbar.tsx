'use client';
import Image from "next/image";
import Link from "next/link";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const [showSideBar,setShowSideBar] = useState(false);

    useEffect(() => {
      const desktopNav = document.getElementById('desktopNav');
      const handleScroll = () => {
        const offset = window.scrollY;
        if (offset > 50) { // Adjust the scroll position as needed
          desktopNav?.classList.add('stickyNav');
        } else {
          desktopNav?.classList.remove('stickyNav');
        }
      };
  
      window.addEventListener('scroll', handleScroll);
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, []);

    const IconStyle = {fontSize: {xs: '35px', sm: '40px'}, color: '#FFFFFF', p: '30px'};
    const isBtnActive = (path: string): boolean => {
      return pathname === path;
    }
  return (
    <nav>
        <ul id="desktopNav" >
            <li><Link href="/"><Image src="/Logo.png" alt="logo" width={160} height={110}/></Link></li>
            <li className="hideOnMobile"><Link href="/" style={{color: isBtnActive('/') ? 'darkOrange': ''}}>Home</Link></li>
            <li className="hideOnMobile"><Link href="/about" style={{color: isBtnActive('/about') ? 'darkOrange': ''}}>About Us</Link></li>
            <li className="hideOnMobile"><Link href="/menu" style={{color: isBtnActive('/menu') ? 'darkOrange': ''}}>Our Menu</Link></li>
            <li className="hideOnMobile"><Link href="/gallery" style={{color: isBtnActive('/gallery') ? 'darkOrange': ''}}>Gallery</Link></li>
            <li className="hideOnMobile"><Link href="/contact" style={{color: isBtnActive('/contact') ? 'darkOrange': ''}}>Contact</Link></li>
            <li className="hideOnMobile"><Link href="/job" style={{color: isBtnActive('/job') ? 'darkOrange': ''}}>Job</Link></li>
            <li className="hideOnDesktop" onClick={()=>setShowSideBar(true)}><MenuIcon sx={IconStyle}/></li>
        </ul>
        <ul className={showSideBar ? 'sideBar' : 'hideSideBar'}>
            <li onClick={()=>setShowSideBar(false)}><CloseIcon sx={IconStyle}/></li>
            <li><Link href="/" onClick={()=>setShowSideBar(false)} style={{color: isBtnActive('/') ? 'darkOrange': ''}}>Home</Link></li>
            <li><Link href="/about" onClick={()=>setShowSideBar(false)} style={{color: isBtnActive('/about') ? 'darkOrange': ''}}>About Us</Link></li>
            <li><Link href="/menu" onClick={()=>setShowSideBar(false)} style={{color: isBtnActive('/menu') ? 'darkOrange': ''}}>Our Menu</Link></li>
            <li><Link href="/gallery" onClick={()=>setShowSideBar(false)} style={{color: isBtnActive('/gallery') ? 'darkOrange': ''}}>Gallery</Link></li>
            <li><Link href="/contact" onClick={()=>setShowSideBar(false)} style={{color: isBtnActive('/contact') ? 'darkOrange': ''}}>Contact</Link></li>
            <li><Link href="/job" onClick={()=>setShowSideBar(false)} style={{color: isBtnActive('/job') ? 'darkOrange': ''}}>Job</Link></li>
        </ul>
    </nav>
  )
}
