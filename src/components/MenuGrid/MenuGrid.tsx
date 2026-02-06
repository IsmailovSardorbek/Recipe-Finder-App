import { useContext } from 'react'
import Context from '../../context'
import FoodCard from '../FoodCard/FoodCard'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilter } from '@fortawesome/free-solid-svg-icons'
import type { Recipe } from '../../types'
import './menu-grid.css'

export default function MenuGrid() {
  const { clearFilters, filteredRecipes } = useContext(Context)

  return (
    <>
      <div className='container'>
        <div className='menu-grid'>
          {filteredRecipes.length ? (
            <ul className='menu-wrapper'>
              {filteredRecipes.map((recipe: Recipe) => {
                return <FoodCard recipe={recipe} key={recipe.id} />
              })}
            </ul>
          ) : (
            <>
              <div className='no-result'>
                <FontAwesomeIcon
                  icon={faFilter}
                  fontSize={28}
                  style={{
                    marginBottom: '1.5rem',
                    background: 'rgb(41, 37, 36)',
                    borderRadius: '100%',
                    padding: '1rem 0.75rem',
                    color: 'rgb(168, 162, 158)',
                  }}
                />

                <h2>No recipes found</h2>
                <p>Try adjusting your search or filters</p>

                <span onClick={clearFilters}>Clear all filters</span>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
