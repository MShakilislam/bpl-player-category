import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';

const AvailabolePlayer = ({ fetchPromise, setAvailableBlance, availableBlance, perchasedPlayer, setPerchasedPlayer }) => {

    const fetchData = use(fetchPromise)

    return (
        <div className='max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>
            {
                fetchData.map(players => <PlayerCard  perchasedPlayer={perchasedPlayer} setPerchasedPlayer={setPerchasedPlayer} availableBlance={availableBlance} setAvailableBlance={setAvailableBlance} players={players}></PlayerCard>)
            }


        </div>
    );
};

export default AvailabolePlayer;