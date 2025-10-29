import React from 'react';
import FooterImage from '../../../assets/banner-main.png'

const FooterSection = () => {
    return (
        <div className='bg-gray-900'>
            <div className='max-w-[1250px] mx-auto pt-6 pb-6'>
                <div className='flex justify-center items-center mt-4'>
                    <img src={FooterImage} alt="mx-auto" />
                </div>
                <div className='text-white grid md:grid-cols-2 sm:grid-cols-1 gap-5 m-6'>
                    <div className='grid md:grid-cols-2 sm:grid-cols-1 gap-3 m-2'>
                        <div>
                            <h2 className='text-white font-bold text-2xl'>About Us</h2>
                            <p className='text-gray-400 pt-2.5'>We are a passionate team <br /> dedicated to providing the best <br /> services to our customers.</p>
                        </div>
                        <div>
                            <h2 className='text-white font-bold text-2xl'>Quick Links</h2>
                            <ul className='text-gray-300 pt-2.5 space-y-3.5 list-disc '>
                                <li><a href="#">Home</a></li>
                                <li><a href="#">Service</a></li>
                                <li><a href="#">About</a></li>
                                <li><a href="#">Contact</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className='flex  flex-col '>
                        <h2 className='text-white font-bold text-2xl'>Subscribe</h2>
                        <p className='text-gray-300 py-5'>Subscribe to our newsletter for the <br /> latest updates.</p>
                        <form
                            action="#"
                            class="flex items-center justify-center w-full max-w-[500px] px-2"
                        >
                            <input
                                type="email"
                                placeholder="Enter your email"
                                class="flex-1 min-w-[100px] sm:min-w-[100px] md:min-w-[200px] px-2 sm:px-4 py-2 text-gray-700 bg-white focus:outline-none rounded-l-full text-sm sm:text-base"
                            />
                            <button
                                type="submit"
                                class="px-3 sm:px-5 py-2 font-semibold text-black rounded-r-full bg-gradient-to-r from-yellow-200 via-pink-300 to-orange-400 hover:from-yellow-300 hover:to-orange-500 transition-all duration-300 cursor-pointer whitespace-nowrap text-sm sm:text-base"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className=' bg-gray-950'>
                <footer className='max-w-[1250px] mx-auto pt-6 pb-6 text-center'>
                    <p className='text-gray-300'>&copy;SHAKIL All Right Reserved</p>
                </footer>
            </div>
        </div>
    );
};

export default FooterSection;