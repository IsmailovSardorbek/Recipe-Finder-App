import { useContext } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faKitchenSet, faSearch, faX } from '@fortawesome/free-solid-svg-icons'
import Context from '../../context'
import './hero.css'

export default function Hero() {
  const { searchValue, setSearchValue } = useContext(Context)

  return (
    <div className='hero'>
      <div className='container'>
        <FontAwesomeIcon
          icon={faKitchenSet}
          fontSize={22}
          style={{
            backgroundColor: '#f9731633',
            padding: '1rem',
            borderRadius: '100%',
            color: 'rgb(251, 146, 60)',
          }}
        />

        <h1>
          Discover Your Next <span>Favorite Meal</span>
        </h1>

        <p>
          Explore thousands of delicious recipes tailored to your dietary needs
          and preferences.
        </p>

        <form className='input-group' onSubmit={(e) => e.preventDefault()}>
          <FontAwesomeIcon icon={faSearch} />
          <input
            type='text'
            placeholder='Search for recipes...'
            className='search-input'
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value)
            }}
          />

          <FontAwesomeIcon
            icon={faX}
            className={`clear-text ${searchValue.length > 0 ? 'show' : 'hide'}`}
            onClick={(): void => setSearchValue('')}
          />
        </form>
      </div>
    </div>
  )
}
