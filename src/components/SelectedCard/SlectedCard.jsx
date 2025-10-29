import React from 'react';

const SlectedCard = ({player,removePlayer}) => {
    // console.log(player)

    const handleRemove = () =>{
        removePlayer(player)
    }

    return (
            <div className='border-1 rounded-xl mx-2 mt-4 border-gray-500 p-2 flex justify-between items-center mb-3'>
                <div className='flex items-center'>
                    <img src={player.player_image} className='w-[60px] h-[50px] rounded-xl' alt="" />
                    <div className='ml-2'>
                        <h2 className='font-bold'>Name : {player.player_name} </h2>
                        <p>{player.batting_style}</p>
                    </div>
                </div>
                <div onClick={handleRemove}>
                    <img src="https://i.ibb.co.com/x81KQMct/Vector-1.png" alt="" className='cursor-pointer' />
                </div>
            </div>
    );
};

export default SlectedCard;