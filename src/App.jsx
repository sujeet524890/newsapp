import './App.css'
import Mainbanner from './Components/Mainbanner'
import Navbar from './Components/Navbar'
import NewsCard from './Components/NewsCard'
import Lastbanner from './Components/lastbanner'

function App() {
  

  return (
    <>
     
         <Navbar></Navbar> 
       {/* <Mainbanner></Mainbanner>  */}
        <NewsCard></NewsCard>
        <Lastbanner></Lastbanner>
    </>
  )
}

export default App
