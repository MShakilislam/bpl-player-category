import React from 'react';

import navImg from '../../assets/logo.png';
import coinImg from '../../assets/dollar1.png';
const Navebar = ({availableBlance}) => {
    return (
        <div className="navbar max-w-[1250px] mx-auto">
            <div className="flex-1">
                <img className='w-[60px] h-[60px]' src={navImg} alt="" />
            </div>
            <div className="flex items-center justify-center">
                <span className='mr-2 font-bold'>{availableBlance}</span>
                <span className='mr-2 font-semibold text-xl'>Coin</span>
                <img src={coinImg} alt="" />
            </div>
        </div>
    );
};

export default Navebar;