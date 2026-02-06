import { faSliders } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import './filters-bar.css'
import { useContext, useState } from 'react'
import Context from '../../context'

export default function FiltersBar() {
  const {
    toggleAdvancedFilters,
    showFavoriteRecipes,
    showOnlyFavorites,
    filteredRecipes,
  } = useContext(Context)

  const [classIsActive, setClassIsActive] = useState(false)

  const toggleClass = () => setClassIsActive((prev) => !prev)

  const length = filteredRecipes.length

  return (
    <div className='container'>
      <div className='filters-bar'>
        <div className='bar-content'>
          <div className='bar-left'>
            <button
              className={`filter-btn ${classIsActive ? 'active' : ''}`}
              onClick={() => {
                toggleAdvancedFilters()
                toggleClass()
              }}
            >
              <FontAwesomeIcon icon={faSliders} />
              Filters
            </button>

            <div className='v-line'></div>

            <button
              className={`favs-btn ${showOnlyFavorites ? 'text-red' : ''}`}
              onClick={showFavoriteRecipes}
            >
              {showOnlyFavorites ? 'Show All' : 'Show Favorites Only'}
            </button>
          </div>
          <div className='bar-right'>
            {`Showing ${length} recipe${length > 1 || length === 0 ? 's' : ''}`}{' '}
          </div>
        </div>
      </div>
    </div>
  )
}
