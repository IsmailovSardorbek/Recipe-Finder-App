import type { Nutrition } from '../../types'
import './ingredients-list.css'

type IngredientsListProps = {
  ingredients: string[]
  nutritions: Nutrition[]
}

export default function IngredientsList({
  ingredients,
  nutritions,
}: IngredientsListProps) {
  return (
    <div className='ingredients'>
      <h2>
        <span>1</span>
        &nbsp; Ingredients
      </h2>

      <ul className='ingredients-list'>
        {ingredients.map((ing: string) => (
          <li>{ing}</li>
        ))}
      </ul>

      <h3>Nutrition per serving</h3>

      <ul className='nutritions-list'>
        {nutritions.map((nutrition: Nutrition) => {
          return (
            <li style={nutrition.style || {}}>
              <div className='ntr-type'>{nutrition.type.toUpperCase()}</div>
              <span className='ntr-amount'>{nutrition.amount}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
