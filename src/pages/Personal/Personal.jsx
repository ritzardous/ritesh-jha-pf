import { Helmet } from 'react-helmet-async'
import Worlds from '../../common/Worlds'
import Shelf from './shelf/Shelf'
import books from './books/books'
import screen from './screen/screen'
import Activities from './activities/Activities'
import Treks from './treks/Treks'
import styles from './Personal.module.css'

export default function Personal() {
  return (
    <main className={styles.page}>
      <Helmet>
        <title>Off the clock | Ritesh Jha</title>
        <meta name="description" content="Ritesh’s trail journal, bookshelf, watchlist and favourite sports." />
      </Helmet>
      <header className={styles.hero}>
        <div className={styles.bar}>
          <strong>Ritesh Jha<span>✳</span></strong>
          <Worlds />
        </div>
        <h1>Off the <em>clock.</em></h1>
        <p>Things I get up to when the laptop’s shut.</p>
      </header>
      <div className={styles.collection}>
        <Treks />
        <Shelf heading="Bookshelf" items={books} />
        <Shelf heading="Movies & series" items={screen} film />
        <Activities />
      </div>
    </main>
  )
}
