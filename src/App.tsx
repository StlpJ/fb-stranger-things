import './App.css'
import characters from './data/data'
import CharactersCard from './component/CharactersCard'
import { useState } from 'react'


function App() {

  const [search, setSearch] = useState('')
  const filteredCharacters = (characters.filter((character)=>character.name.toLowerCase().includes(search.toLowerCase())))
  const [friendRequest, setFriendRequest] = useState([])
  const [showFriend, setShowFriend] =useState(false)
  const [theme, setTheme] = useState('light')
  const [isGlitch, setIsGlitch] = useState(false)

  function toggleTheme(){
    if (theme === 'dark'){
      setTheme('light')
  } else {
     let roll = Math.random()
     if (roll < 0.3){
      setIsGlitch(true)
      setTimeout(() => { setIsGlitch(false)}, 10000);
      return
     }
    setTheme('dark')
  }
}
console.log(isGlitch)

  const requestedCharacters = characters.filter((character)=>{return friendRequest.includes(character.id)})
  /*Parmi characters, je garde uniquement ceux dont l’id est présent dans friendRequest. */

  function handleAddFriend(id){
    if (!(friendRequest.includes(id))){
    setFriendRequest([...friendRequest, id]);
    } else if ((friendRequest.includes(id))){
      setFriendRequest(friendRequest.filter((element)=>{return element !== id}))
  }
  }


  return (

    <div className={isGlitch ? `is-glitch` : `app ${theme}`}>
      <nav className='navbar'>
        <h1>hawkins  network</h1>
                <button  type='button' className='theme-btn' onClick={()=>{toggleTheme()}}>{theme === 'light' ? 'dark mode' : 'clear mode'}</button>
          <button type='button' className='friends-btn' onClick={()=>{setShowFriend(!showFriend)}} > 
            👥 Friends ({friendRequest.length})
          </button>
        {showFriend && 
        <div className='overlay' onClick={()=>{setShowFriend(false)}}>
          <aside className='friends-panel'>
            <h3>Friends request sent</h3>
              <ul>
                {requestedCharacters.length === 0 ? <p className='no-requests'>No friend requests sent yet</p> : requestedCharacters.map((requestedCharacter)=>{return  <li key={requestedCharacter.id}><span className='friends-panel-span'> <img src={requestedCharacter.picture} alt="" /> {requestedCharacter.name} {requestedCharacter.email}</span><hr /></li>})}
              </ul>
          </aside> 
        </div>
        }
      </nav>
      <section className='principale'>
          <input type='text'   placeholder={isGlitch ? 'a bit late 2611' : 'Search by name...'} value={search} className='search' onChange={(event)=>{
            setSearch(event.target.value)}}>            
          </input>
          <div className='character-card'>
            {filteredCharacters.length === 0 ? "No results" : filteredCharacters.map((character)=> {return <CharactersCard key={character.id} character={character} onAddFriend={handleAddFriend}  requested={friendRequest.includes(character.id)} isGlitch={isGlitch}/>})}
          </div>
      </section>
    </div>
  )
}

export default App
