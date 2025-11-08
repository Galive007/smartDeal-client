import React from 'react';
import { NavLink } from 'react-router';

const MyLink = ({ to, children, className }) => {
    return (

        <NavLink to={to} className={({ isActive }) => isActive ? "text-[#9F62F2] font-bold text-lg" : `${className}`}>{children}</NavLink>

    );
};

export default MyLink;