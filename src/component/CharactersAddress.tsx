import './CharacterAddress.css'

function CharactersAddress({character}){

    return (
    <>

      <article className="address">
          <span><strong>Status: </strong> {character.status}</span>
          <span><strong>Location:</strong> {character.location}</span>
      </article>

    </>
    ) 
}

export default CharactersAddress