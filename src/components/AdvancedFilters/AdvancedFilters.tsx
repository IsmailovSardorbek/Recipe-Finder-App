import { useContext } from 'react'
import {
  faCheck,
  faFireFlameCurved,
  faLeaf,
  faUtensils,
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Context from '../../context'
import './advanced-filters.css'

export default function AdvancedFilters() {
  const {
    range,
    setRange,
    preferences,
    foodTypes,
    showAdvancedFilters,
    mealType,
    setMealType,
    selectedPreferences,
    setSelectedPreferences,
  } = useContext(Context)

  return (
    <div className='container'>
      <div className={`advanced-filters ${!showAdvancedFilters ? 'hide' : ''}`}>
        <div className='filters-grid'>
          <div className='filters-grid__item'>
            <div className='grid-item__title'>
              <FontAwesomeIcon icon={faLeaf} color='green' />
              <h4>Dietary Preferences</h4>
            </div>

            <ul className='food-prefs'>
              {preferences.map((pref: string) => {
                return (
                  <li
                    key={pref}
                    onClick={() =>
                      setSelectedPreferences((prevPrefs: string[]) =>
                        !prevPrefs.includes(pref)
                          ? [...prevPrefs, pref]
                          : prevPrefs.filter((prevPref) => prevPref !== pref),
                      )
                    }
                    className={`${selectedPreferences.includes(pref) ? 'selected-pref' : ''}`}
                  >
                    {selectedPreferences.includes(pref) ? (
                      <FontAwesomeIcon icon={faCheck} fontSize={10} />
                    ) : (
                      ''
                    )}
                    &nbsp;
                    {pref}
                  </li>
                )
              })}
            </ul>
          </div>
          <div className='filters-grid__item'>
            <div className='grid-item__title'>
              <FontAwesomeIcon icon={faUtensils} color='coral' />
              <h4>Meal Type</h4>
            </div>

            <ul className='food-types'>
              {foodTypes.map((type: string) => {
                return (
                  <li
                    key={type}
                    onClick={() => {
                      setMealType((prevType: string) =>
                        prevType === type ? 'all' : type,
                      )
                    }}
                    className={`${mealType === type ? 'selected-type' : ''}`}
                  >
                    {type}
                  </li>
                )
              })}
            </ul>
          </div>
          <div className='filters-grid__item'>
            <div className='grid-item__title'>
              <FontAwesomeIcon icon={faFireFlameCurved} color='red' />
              Calories Range
            </div>
            <div className='calories-range'>
              <span>0 kcal</span>
              <span>1000+ kcal</span>
            </div>

            <input
              type='range'
              min={0}
              max={1000}
              step={50}
              value={range}
              className='range-input'
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setRange(Number(e.target.value))
              }
            />

            <div
              style={{
                textAlign: 'center',
                marginTop: '1rem',
                fontFamily: 'sans-serif',
                color: 'rgba(251, 146, 60)',
                fontWeight: 550,
              }}
            >
              Up to {range} kcal
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
