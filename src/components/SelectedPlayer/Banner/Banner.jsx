import React from 'react';
import banner from '../../../assets/bg-shadow.png';
import bannerLogo from '../../../assets/banner-main.png'

const Banner = () => {
    return (
        <div className='max-w-[1250px] mx-auto bg-gray-950 rounded-2xl' >
            <div className='h-[500px] bg-no-repeat bg-cover bg-center rounded-2xl flex items-center flex-col justify-center mt-2 mb-9' style={{ backgroundImage: `url(${banner})` }}>
                <img src={bannerLogo} alt="" />
                <h1 className='font-bold sm:text-2xl md:text-4xl text-white m-3'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
                <p className='text-white pb-4'>Beyond Boundaries Beyond Limits</p>
                <button className="btn  bg-[#1A77F2] text-white border-[#005fd8]">
                    <svg aria-label="Facebook logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path fill="white" d="M8 12h5V8c0-6 4-7 11-6v5c-4 0-5 0-5 3v2h5l-1 6h-4v12h-6V18H8z"></path></svg>
                    Login with Facebook
                </button>
            </div>

        </div>
    );
};

export default Banner;