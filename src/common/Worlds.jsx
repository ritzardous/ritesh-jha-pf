import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link, useMatch } from 'react-router-dom'
import { FiCode, FiSun, FiX, FiChevronDown } from 'react-icons/fi'
import styles from './Worlds.module.css'

export default function Worlds() {
  const dialog = useRef(null)
  const personal = !!useMatch('/personal')
  return <>
    <button type="button" className={styles.trigger} data-personal={personal}
      aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
      <i aria-hidden="true" /> Worlds <FiChevronDown />
    </button>
    {createPortal(
      <dialog ref={dialog} aria-label="Choose your world" className={styles.portal} data-lenis-prevent
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <button aria-label="Close portal" onClick={() => dialog.current.close()}><FiX /></button>
        <Link to="/" aria-current={!personal ? 'page' : undefined} onClick={() => dialog.current.close()}>
          <FiCode /> Professional <small>{personal ? 'Enter →' : 'You are here'}</small>
        </Link>
        <Link to="/personal" aria-current={personal ? 'page' : undefined} onClick={() => dialog.current.close()}>
          <FiSun /> Personal <small>{personal ? 'You are here' : 'Enter →'}</small>
        </Link>
      </dialog>, document.body)}
  </>
}
