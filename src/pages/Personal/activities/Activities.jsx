import { GiShuttlecock, GiRunningShoe, GiCycling } from 'react-icons/gi'
import { FaStrava } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import styles from './Activities.module.css'

const sports = [
  { name: 'Badminton', icon: GiShuttlecock, theme: styles.court },
  { name: 'Running', icon: GiRunningShoe, theme: styles.track },
  { name: 'Cycling', icon: GiCycling, theme: styles.road },
]

export default function Activities() {
  return (
    <section className={styles.section} aria-labelledby="activities">
      <h2 id="activities">On the move</h2>
      <ul>
        {sports.map(({ name, icon: Icon, theme }) => (
          <li key={name} className={theme}>
            <Icon aria-hidden="true" />{name}
          </li>
        ))}
      </ul>
      <a href="https://strava.app.link/17OXLgQcN8b" target="_blank" rel="noreferrer">
        <FaStrava aria-hidden="true" /> Find me on Strava <FiArrowUpRight aria-hidden="true" />
      </a>
    </section>
  )
}
