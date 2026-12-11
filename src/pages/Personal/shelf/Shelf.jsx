import { useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { FiArrowLeft, FiArrowRight, FiX } from 'react-icons/fi'
import PropTypes from 'prop-types'
import s from './Shelf.module.css'

const options = {
  loop: true, align: 'start',
  breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
}

export default function Shelf({ heading, items, film = false }) {
  const [viewport, api] = useEmblaCarousel(options)
  const [first, setFirst] = useState(0)
  const [selected, setSelected] = useState(0)
  const dialog = useRef(null)
  const count = items.length
  const current = items[selected]

  useEffect(() => {
    if (!api) return
    const update = () => setFirst(api.selectedScrollSnap())
    api.on('select', update).on('reInit', update)
    return () => { api.off('select', update).off('reInit', update) }
  }, [api])

  if (!count) return null

  function move(step) {
    if (dialog.current.open) {
      const next = (selected + count + step) % count
      setSelected(next)
    } else if (step < 0) api?.scrollPrev()
    else api?.scrollNext()
  }

  function artwork(item) {
    return item.cover
      ? <img src={item.cover} alt="" loading="lazy" data-spread={item.spread} />
      : <strong className={s.dream}>{item.title}</strong>
  }

  return (
    <section className={s.shelf} aria-label={heading} aria-roledescription="carousel"
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') move(-1)
        if (e.key === 'ArrowRight') move(1)
      }}>
      <div className={s.controls}>
        <h2>{heading}</h2>
        <output>{first + 1} / {count}<span>{items[first].title}</span></output>
        <button aria-label={'Previous in ' + heading} onClick={() => move(-1)}><FiArrowLeft /></button>
        <button aria-label={'Next in ' + heading} onClick={() => move(1)}><FiArrowRight /></button>
      </div>
      <div className={s.viewport} ref={viewport}>
        <div className={s.row}>
          {items.map((item, index) => (
            <article key={item.title}>
              <button className={film ? s.poster : s.book} aria-haspopup="dialog"
                aria-label={'View ' + item.title} onClick={() => {
                  setSelected(index)
                  dialog.current.showModal()
                }}>
                {artwork(item)}
              </button>
              {item.status && <mark>{item.status}</mark>}
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className={s.viewer} aria-labelledby={film ? 'poster-title' : 'book-title'}
        data-lenis-prevent onClick={e => { if (e.target === dialog.current) dialog.current.close() }}>
        <div>
          <button className={s.close} aria-label="Close" onClick={() => dialog.current.close()}><FiX /></button>
          {artwork(current)}
          <div className={s.controls}>
            <button aria-label="Previous cover" onClick={() => move(-1)}><FiArrowLeft /></button>
            <div aria-live="polite">
              <h3 id={film ? 'poster-title' : 'book-title'}>{current.title}</h3>
              {current.subtitle && <p>{current.subtitle}</p>}
              <p>{[current.by, current.status].filter(Boolean).join(' · ')}</p>
            </div>
            <button aria-label="Next cover" onClick={() => move(1)}><FiArrowRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}

Shelf.propTypes = {
  heading: PropTypes.string.isRequired,
  items: PropTypes.arrayOf(PropTypes.shape({ title: PropTypes.string.isRequired })).isRequired,
  film: PropTypes.bool,
}
