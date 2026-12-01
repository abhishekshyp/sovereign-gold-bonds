import { useEffect, useState } from 'react'

const FILES = {
  tranches: 'tranches.json',
  goldbees: 'goldbees.json',
  goldUsd: 'gold_usd.json',
  usdInr: 'usdinr.json',
  gsec: 'gsec.json',
  meta: 'meta.json',
}

// Loads the JSON files that the daily workflow refreshes in public/data/.
// `cache: 'no-cache'` makes the browser revalidate, so a new day's data shows
// without a hard refresh.
export function useData() {
  const [state, setState] = useState({ loading: true, error: null, data: null })
  useEffect(() => {
    let alive = true
    const base = `${import.meta.env.BASE_URL}data/`
    Promise.all(
      Object.entries(FILES).map(async ([key, file]) => {
        const res = await fetch(base + file, { cache: 'no-cache' })
        if (!res.ok) {
          if (key === 'tranches')
            throw new Error(`Could not load ${file} (${res.status})`)
          return [key, null]
        }
        return [key, await res.json()]
      })
    )
      .then(
        (entries) =>
          alive &&
          setState({
            loading: false,
            error: null,
            data: Object.fromEntries(entries),
          })
      )
      .catch(
        (error) => alive && setState({ loading: false, error, data: null })
      )
    return () => {
      alive = false
    }
  }, [])
  return state
}
