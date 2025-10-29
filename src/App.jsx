import { Suspense, useState } from 'react';
import './App.css';
import { ToastContainer,  } from 'react-toastify';
import AvailabolePlayer from './components/AvailabolePlayer/AvailabolePlayer';
import Navebar from './components/NavBar/Navebar';
import SelectedPlayer from './components/SelectedPlayer/SelectedPlayer';
import Banner from './components/SelectedPlayer/Banner/Banner';
import FooterSection from './components/SelectedPlayer/FooterSection/FooterSection';

const fetchPlayer = async () => {
  const res = await fetch("/players.json")
  return res.json()
}

const fetchPromise = fetchPlayer()

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBlance, setAvailableBlance] = useState(2670000);
  const [perchasedPlayer, setPerchasedPlayer] = useState([]);

  const removePlayer = (p) => {
    const filterData = perchasedPlayer.filter(ply => ply.player_name !== p.player_name)
    console.log(filterData)
    setPerchasedPlayer(filterData)
    setAvailableBlance(availableBlance+ parseInt(p.auction_price.split("USD").join("").split(",").join("")))
  }

  return (
    <>
      <Navebar availableBlance={availableBlance}></Navebar>

      <Banner></Banner>

      <div className='max-w-[1250px] mx-auto flex justify-between items-center'>
        <h1 className='font-bold sm:text-xl md:text-2xl'>{toggle === true ? "Available Players" : `Selected Player (${perchasedPlayer.length}/8)`}</h1>
        <div className='font-bold'>
          <button onClick={() => setToggle(true)} className={`p-2 border-1 border-gray-500 rounded-l-2xl border-r-0 cursor-pointer ${toggle === true ? "bg-[#E7FE29]" : ""}`}>Available</button>
          <button onClick={() => setToggle(false)} className={`p-2 border-1 border-gray-500 rounded-r-2xl border-l-0 cursor-pointer ${toggle === false ? "bg-[#E7FE29]" : ""}`}>Selected<span>({perchasedPlayer.length})</span></button>
        </div>
      </div>

      {
        toggle === true ? <Suspense fallback={<span className="loading loading-spinner loading-lg"></span>}>
          <AvailabolePlayer perchasedPlayer={perchasedPlayer} setPerchasedPlayer={setPerchasedPlayer} availableBlance={availableBlance} setAvailableBlance={setAvailableBlance} fetchPromise={fetchPromise}></AvailabolePlayer>
        </Suspense> : <SelectedPlayer removePlayer={removePlayer} perchasedPlayer={perchasedPlayer}></SelectedPlayer>
      }

    <FooterSection></FooterSection>

      <ToastContainer/>

    </>
  )
}

export default App
