import { FiMapPin, FiArrowUpRight } from 'react-icons/fi'
import { LuMountain } from 'react-icons/lu'
import treks from './peaks'
import s from './Treks.module.css'

export default function Treks() {
  return <section aria-label="Treks">
    <h2>Trail journal</h2>
    <div className={s.trails}>
      {treks.map(trek => (
        <article key={trek.title}>
          <img src={trek.photo || trek.illustration} alt={trek.alt || ''} />
          <a className={s.height} href={trek.source} target="_blank" rel="noreferrer">
            <LuMountain /> Summit {trek.height} <FiArrowUpRight />
          </a>
          <div>
            <h3>{trek.title}</h3>
            <p>{trek.area}</p>
            <a href={'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(trek.location)}
              target="_blank" rel="noreferrer" aria-label={'Open map for ' + trek.title}>
              <FiMapPin /> Map
            </a>
          </div>
        </article>
      ))}
    </div>
  </section>
}
