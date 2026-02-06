import './instructions.css'

type InstructionsListProps = {
  instructions: string[]
}

export default function InstructionsList({
  instructions,
}: InstructionsListProps) {
  return (
    <div className='instructions'>
      <h2>
        <span>2</span>
        &nbsp; Instructions
      </h2>

      <ul className='instructions-list'>
        {instructions.map((instruction) => {
          return <li>{instruction}</li>
        })}
      </ul>
    </div>
  )
}
