import './App.css'
import ProfileCard from './components/ProfileCard'

function App() {
 
  let persons = [
    {
      name: "Anjali",
      image: "https://png.pngtree.com/png-vector/20240603/ourmid/pngtree-female-lawyer-professional-worker-avatar-png-image_12604865.png",
      des:"Fullstack developer"
    },
    {
     name: "Sree",
      image: "https://t4.ftcdn.net/jpg/08/23/95/89/360_F_823958944_1c9covIC7Tl7eyJtWoTiXc0L4vP6f43q.jpg",
      des:"Fullstack developer" 
    },
    {
      name: "Nileena",
      image: "https://png.pngtree.com/png-clipart/20231210/original/pngtree-business-girl-avatar-cartoon-png-image_13810300.png",
      des:"Fullstack developer"
    },
    {
      name: "Albi",
      image: "https://png.pngtree.com/png-vector/20250718/ourmid/pngtree-cartoon-hand-drawn-handsome-boy-avatar-png-image_16798195.webp",
      des:"Fullstack developer"
    },
    {
      name: "Kashi",
      image: "https://img.freepik.com/premium-photo/3d-male-cartoon-character-online-webinar-business_1029473-773626.jpg?semt=ais_hybrid&w=740&q=80",
      des:"Fullstack developer"
    }
]
  return (
    <div>
      <ProfileCard persons={persons} />
   </div>
  )
}

export default App