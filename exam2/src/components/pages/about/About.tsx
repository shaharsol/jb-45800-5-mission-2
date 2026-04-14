import './About.css'

export default function About() {
  return (
    <div className='About'>
      <h1>About</h1>

      <div className='About-card'>
        <p>
          This website presents the current weather according to a selected
          locality in Israel.
        </p>

        <p>
          The user selects a locality from the list, and the system immediately
          displays the current weather.
        </p>

        <p><strong>Developer:</strong> Kamal Weshahe</p>
      </div>
    </div>
  )
}