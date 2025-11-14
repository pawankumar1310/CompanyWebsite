import {Mail, Phone } from "lucide-react";
import { IconBrandFacebook,IconBrandInstagram,IconBrandTwitter,IconBrandGoogle,IconBrandLinkedin     } from '@tabler/icons-react';
import { IconMapPin } from '@tabler/icons-react';
const Header = ()=>{
    const logos = [
        {id : 1, logo : <IconBrandFacebook stroke={1.5} size={20} />},
        {id : 2, logo : <IconBrandInstagram stroke={1.5} size={20} />},
        {id : 3, logo : <IconBrandTwitter stroke={1.5} size={20} />},
        {id : 4, logo : <IconBrandLinkedin stroke={1.5} size={20} />},
        {id : 5, logo : <IconBrandGoogle stroke={1.5} size={20} />},
    ]
    return(
        <>
        <div className="h-12 flex justify-center bg-[#032D60] text-white fixed w-screen z-20">
            <div className="w-[90%] h-full flex justify-between items-center text-sm">
                <div className="logo flex gap-5">
                    {logos.map((item) => {
                        return <span className="" key={item.id}>{item.logo}</span>
                    })}
                </div>
                <div className="contact flex gap-10">
                    <span className="flex items-center gap-1.5 cursor-pointer" >
                        <IconMapPin stroke={1} />
                        74/19B1 Basthi Road, GKD Nagar, Hosur, Tamil Nadu, 635109
                    </span>
                    <span className="flex items-center gap-1.5 cursor-pointer">
                       <Phone className="h-4"/>
                        Call us: +91 7200523109
                    </span>
                    <span className="flex items-center gap-1.5 cursor-pointer">
                        <Mail className="h-4"/>
                        Mail us: info@friendzion.com
                    </span>
                </div>
            </div>
        </div>

        </>
    )
}

export default Header;