import { useContext } from 'react'
import Context from '../../context'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { Recipe } from '../../types'
import {
  faClock,
  faFire,
  faHeart,
  faUserGroup,
} from '@fortawesome/free-solid-svg-icons'
import './food-card.css'
import { useNavigate } from 'react-router'

type FoodCardProps = {
  recipe: Recipe
}

export default function FoodCard({ recipe }: FoodCardProps) {
  const foodCardBackgroundImageURL = recipe.imgUrl + `${recipe.id}.jpg`
  const { addToFavorites } = useContext(Context)
  const navigate = useNavigate()

  return (
    <li className='menu-item' key={recipe.id}>
      <div className='food-card'>
        <div
          className='card-top'
          style={{
            backgroundImage: `url(${foodCardBackgroundImageURL})`,
          }}
        >
          <div className='dark-overlay'>
            <div className='prefs'>
              {recipe.preferences.map((pref: string) => {
                return (
                  <div key={pref} className='pref-item'>
                    {pref}
                  </div>
                )
              })}
            </div>

            <button
              className={`like-btn ${recipe.isFavorite ? ' liked' : ''}`}
              onClick={() => {
                addToFavorites(recipe.id)
              }}
            >
              <FontAwesomeIcon icon={faHeart} />
            </button>
          </div>
        </div>
        <div className='card-body'>
          <h3 onClick={() => navigate(`/recipe/${recipe.id}`)}>
            {recipe.title}
          </h3>

          <hr />

          <div className='card-bottom'>
            <div className='time'>
              <FontAwesomeIcon icon={faClock} />
              &nbsp;
              {recipe.totalTime}
            </div>
            <div className='calories-num'>
              <FontAwesomeIcon icon={faFire} />
              &nbsp;
              {recipe.numberOfCalories}
            </div>
            <div className='servings-num'>
              <FontAwesomeIcon icon={faUserGroup} />
              &nbsp; {recipe.numberOfServings}
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
