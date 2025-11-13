import React, { useState } from 'react'
import Header from '../../components/header/Header'
import Exploremanu from '../../components/exploremenu/Exploremanu'
import FoodDisplay from '../../components/fooddisplay/FoodDisplay';
import AppDownload from '../../components/appdownload/AppDownload';

function Home() {

  const[category, setCategory] = useState('All');

  return (
    <div>
        <Header/>
        <Exploremanu category={category} setCategory={setCategory}/>
        <FoodDisplay category={category}/>
        <AppDownload/>
    </div>
  )
}

export default Home