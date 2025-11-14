import { IconCaretDown } from '@tabler/icons-react';
import { useState } from 'react';
import Company from './Company';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
    const [IsHovered, setIsHovered] = useState(false);

    const handleMouseEnter = () => {
        setIsHovered(true);
    }

    const handleMouseDown = () => {

    }

    const handleMouseLeave = () => {
        setIsHovered(false);
    }
    return (
        <>
            <div className="h-30 flex  justify-center relative">
                <div className="w-[90%]  flex justify-between items-center mt-12">
                    <div className="logo w-45">
                        <span><img src="https://www.friendzion.com/assets/image/FZ.webp"></img></span>
                    </div>
                    <div className="flex text-1xl font-semibold  gap-3 items-center">
                        <span ><NavLink className={({ isActive }) =>
                            isActive ? "text-blue-600 font-bold underline" : "text-black"
                        } to='/'>Home</NavLink></span>
                        <span className={`flex cursor-pointer ${IsHovered ? "text-blue-600" : "text-black"}`}
                            onMouseEnter={handleMouseEnter}
                            onMouseDown={handleMouseDown}
                            onMouseLeave={handleMouseLeave}
                        >
                            <NavLink className={({ isActive }) =>
                                isActive ? "text-blue-600 font-bold underline" : "text-black"
                            } to='/company'>Company</NavLink>
                            <IconCaretDown stroke={1} className={`transition-transform duration-200 ${IsHovered ? "rotate-180" : ""}`} />
                        </span>
                        <span className="flex">Solutions
                            <IconCaretDown stroke={1} />
                        </span>
                        <span className="flex">Services
                            <IconCaretDown stroke={1} />
                        </span>
                        <span className="flex">Technologies
                            <IconCaretDown stroke={1} />
                        </span>
                        <span className="flex">Careers
                            <IconCaretDown stroke={1} />
                        </span>
                        <span className="flex">Portfolio
                            <IconCaretDown stroke={1} />
                        </span>
                        <span className="flex">Contact-Us
                            <IconCaretDown stroke={1} />
                        </span>
                        <button
                            className="bg-blue-400 p-4 rounded-2xl text-white cursor-pointer hover:scale-110 duration-400">
                            Get Free Consultation</button>
                    </div>
                </div>
                <div className='absolute top-30 left-90'>
                    {IsHovered && <Company />}
                </div>
            </div>

        </>
    )
}

export default Navbar;