import CharactersAddress from "./CharactersAddress";
import { useState } from "react";
import './CharacterCard.css'


function CharactersCard({character, onAddFriend, requested, isGlitch}){

  const [display, setDisplay] = useState(false)

  return (
    <>
      <section className="character">
        <article className="card">

        <img src={character.picture} className="avatar" alt="" />
          <div className="info">
              <h2 className="name">{character.name}</h2>
              <span className="mail">{character.email}</span>
              <span className="school">{character.university}</span>
              <span>{character.studies}</span>
          </div>

          <div className="actions">
                  <button className="btn" onClick={()=>{onAddFriend(character.id)}}>
                    {requested ? "Request sent ✅" : "Add friend"}
                  </button>
                  <button type="button" className="more" onClick={()=>{setDisplay(!display)}}>
                  {display ? "Close" : "See more"}
                  </button>
          </div>
          <div className="details">
                  {display && <CharactersAddress character={character} />}
          </div>

        </article>
      </section>      
    </>
  )
}

export default CharactersCard;
