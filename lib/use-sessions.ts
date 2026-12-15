import { useEffect, useState } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { doc, getFirestore, onSnapshot } from "firebase/firestore"
import { auth } from "@/firebase"

interface Session {
  timestamp: string
  duration: number
  task: string
  notes: string[]
}

export function activitiesFor(session?: Session) {
  const notes = session?.notes ?? []
  const activities: string[] = []
  // The desktop client appends a timestamp and a message together.
  for (let i = notes.length - 2; i >= 0; i -= 2) {
    activities.push(`[${notes[i]}] ${notes[i + 1]}`)
  }
  return activities
}

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [status, setStatus] = useState("Loading sessions…")

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    const stopAuth = onAuthStateChanged(auth, (user) => {
      unsubscribe?.()
      setSessions([])
      if (!user) {
        setStatus("Sign in to view your sessions.")
        return
      }
      setStatus("Loading sessions…")
      const ref = doc(getFirestore(), "users", user.uid)
      unsubscribe = onSnapshot(ref, (snapshot) => {
        const saved = snapshot.data()?.sessions
        setSessions(Array.isArray(saved) ? saved : [])
        setStatus("")
      }, () => {
        setSessions([])
        setStatus("Could not load sessions.")
      })
    })
    return () => {
      unsubscribe?.()
      stopAuth()
    }
  }, [])

  return { sessions, status }
}
