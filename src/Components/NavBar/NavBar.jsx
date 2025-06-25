import React, { useRef, useState } from 'react'
import './NavBar.css'
import logo from '../../assets/images/logo_portfolio.png'
import menu_open from '../../assets/images/menu_open.png'
import menu_close from '../../assets/images/menu_close.png'

const NavBar = () => {

    const [menu, setMenu] = useState("Home")

    const menuRef = useRef()

    const ManageMenu = () =>{

        if(menuRef.current.style.display=="flex"){
            menuRef.current.style.animation = "slideRight 0.5s ease-out forwards";

            setTimeout(() => {
                menuRef.current.style.display = "none";
                menuRef.current.classList.remove("slideRight"); 
                document.getElementsByClassName("menu-open")[0].style.display="block"
            }, 500);
        }

        else{
            menuRef.current.style.display="flex"
            document.getElementsByClassName("menu-open")[0].style.display="none"
            menuRef.current.style.animation = "slideLeft 0.5s ease-out forwards";
        }
    }

    window.addEventListener("scroll", () => {
        const scrollPos = window.scrollY;

        const sections = [
            { section: document.getElementById("Home"), nav: document.getElementById("navHome") },
            { section: document.getElementById("AboutMe"), nav: document.getElementById("navAboutMe") },
            { section: document.getElementById("Skills"), nav: document.getElementById("navSkills") },
            { section: document.getElementById("Projects"), nav: document.getElementById("navProjects") },
            { section: document.getElementById("Contact"), nav: document.getElementById("navContact") },
        ];

        sections.forEach(({ section, nav }) => {
            const top = section.offsetTop - 250;
            const bottom = top + section.offsetHeight;
            
            if (scrollPos >= top && scrollPos < bottom) {
            sections.forEach(({ nav }) => {
                nav.classList.remove("Current");
                nav.classList.add("items");
            });
            nav.classList.add("Current");
            nav.classList.remove("items");
            }
        });
    });
    

    

  return (
    <nav className="NavBar">
        <img src={logo} className='my-logo'></img>
        <img src={menu_open} alt="" className='menu-open' onClick={() => ManageMenu()} />
        <ul ref={menuRef}>
            <img src={menu_close} alt="" className='menu-close' onClick={() => ManageMenu()} />
            <li className={menu=="Home" ? "Current" : "items"} onClick={()=> setMenu("Home")} id='navHome'><a href="#">Home</a></li>
            <li className='pipe'>|</li>
            <li className={menu=="About" ? "Current" : "items"} onClick={()=> setMenu("About")} id='navAboutMe' > <a href="#AboutMe">About Me</a></li>
            <li className='pipe'>|</li>
            <li className={menu=="Skills" ? "Current" : "items"} onClick={()=> setMenu("Skills")} id='navSkills' ><a href="#Skills">Skills</a></li>
            <li className='pipe'>|</li>
            <li className={menu=="Projects" ? "Current" : "items"} onClick={()=> setMenu("Projects")} id='navProjects' ><a href="#Projects">Projects</a></li>
            <li className='pipe'>|</li>
            <li className={menu=="Contacts" ? "Current" : "items"} onClick={()=> setMenu("Contacts")} id="navContact" > <a href="#Contact">Contacts</a></li>
        </ul>
    </nav>
  )
}

export default NavBar
