import React, { useState } from 'react';
import groupImg from '../../assets/Group.png';
import { toast } from 'react-toastify';

const PlayerCard = ({ players, setAvailableBlance, availableBlance,perchasedPlayer,setPerchasedPlayer }) => {
    const [isSelected, setIsSelected] = useState(false)

    const handaleSelected = (playerData) => {
        const playersPrice = parseInt(playerData.auction_price.split("USD").join("").split(",").join(""))
        if (availableBlance < playersPrice) {
            toast("Not Available blance")
            return
        }
        setIsSelected(true)
        setAvailableBlance(availableBlance - playersPrice)

        setPerchasedPlayer([...perchasedPlayer,playerData])
        toast("Player Selected")
    }

    return (
        <div className="card bg-base-100 shadow-sm p-4 mb-6">
            <figure>
                <img
                    src={players.player_image}
                    alt="Shoes" className='w-full h-[250px] object-cover' />
            </figure>
            <div className="mt-4">
                <div className='flex'>
                    <img src={groupImg} alt="" /><h2 className="card-title ml-2">{players.player_name}</h2>
                </div>
                <div className='flex justify-between items-center mt-4 pb-2 border-b-1 border-gray-300'>
                    <div className='flex'>
                        <img src={players.flagImg} alt="" className="w-[30px] h-[20px]" />
                        <span className='ml-2'>{players.player_country}</span>
                    </div>
                    <button className='btn'>{players.player_role}</button>
                </div>
                <div className='flex justify-between items-center mt-2'>
                    <span className='font-bold'>Rating</span>
                    <span className='font-bold'>{players.player_rating}</span>
                </div>
                <div className='flex justify-between items-center mt-4'>
                    <span className='font-bold'>{players.batting_style}</span>
                    <span>{players.bowling_style}</span>
                </div>

                <div className="flex items-center justify-between mt-4">
                    <p className='font-bold'>Price: {players.auction_price}</p>
                    <button disabled={isSelected} onClick={() => { handaleSelected(players) }} className="btn ">{isSelected === true ? "Selected" : "Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;