import { useContext } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { Recipe } from '../../types'
import {
  faClock,
  faFire,
  faHeart,
  faUserGroup,
} from '@fortawesome/free-solid-svg-icons'
import Context from '../../context'
import './recipe-card.css'
import RecipeContent from '../RecipeContent/RecipeContent'
import IngredientsList from '../IngredientsList/IngredientsList'
import InstructionsList from '../InstructionsList/InstructionsList'

type RecipeCardProps = {
  recipe: Recipe
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const { addToFavorites } = useContext(Context)

  return (
    <div className='wrapper'>
      <div className='recipe-card'>
        <div className='food-card__top'>
          <div className='card-top-left'>
            <div className='preferences'>
              {recipe.preferences.map((preference: string) => {
                return <div key={preference}>{preference}</div>
              })}
            </div>

            <div className='meal-types'>
              {recipe.mealTypes.map((mealType: string) => {
                return <div key={mealType}>{mealType}</div>
              })}
            </div>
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

        <h1>{recipe.title}</h1>

        <hr />

        <div className='info-bar'>
          <div className='info-bar__content'>
            <div className='bar-item'>
              <FontAwesomeIcon
                icon={faClock}
                fontSize={22}
                style={{ marginBottom: '.5rem', color: 'rgb(249 115 22)' }}
              />
              <div className='total-time'>Total Time</div>
              <span>{recipe.totalTime}in</span>
            </div>
            <div className='bar-item'>
              <FontAwesomeIcon
                icon={faFire}
                fontSize={22}
                style={{ marginBottom: '.5rem', color: 'rgb(249 115 22)' }}
              />
              <div className='total-calories'>Calories</div>
              <span>{recipe.numberOfCalories}</span>
            </div>
            <div className='bar-item'>
              <FontAwesomeIcon
                icon={faUserGroup}
                fontSize={22}
                style={{ marginBottom: '.5rem', color: 'rgb(249 115 22)' }}
              />
              <div className='total-servings'>Servings</div>
              <span>{recipe.numberOfServings} pp</span>
            </div>
          </div>
        </div>
        <hr />
        <RecipeContent>
          <IngredientsList
            ingredients={recipe.ingredients}
            nutritions={recipe.nutritions}
          />
          <InstructionsList instructions={recipe.instructions} />
        </RecipeContent>
      </div>
    </div>
  )
}
