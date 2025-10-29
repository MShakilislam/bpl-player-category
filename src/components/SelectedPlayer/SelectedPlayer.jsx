import React from 'react';
import SlectedCard from '../SelectedCard/SlectedCard';

const SelectedPlayer = ({ perchasedPlayer,removePlayer }) => {
    // console.log(perchasedPlayer)

    return (
        <div className='max-w-[1250px] mx-auto '>
            {
                perchasedPlayer.map(player => <SlectedCard removePlayer={removePlayer} player={player}></SlectedCard>)
            }
        
        </div >
    );
};

export default SelectedPlayer;