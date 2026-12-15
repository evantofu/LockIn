"use client"

import { activitiesFor, useSessions } from "@/lib/use-sessions"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function SessionHistory() {
  const { sessions, status } = useSessions()
  if (status) return <p>{status}</p>
  if (!sessions.length) return <p>No sessions yet.</p>

  return (
    <div className="space-y-6">
      {sessions.slice().reverse().map((session) => (
        <Card key={session.timestamp} className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle>{session.task}</CardTitle>
            <p>{new Date(session.timestamp).toLocaleString()} · {session.duration / 60} min</p>
          </CardHeader>
          <CardContent>
            {!session.notes?.length && <p>No activity notes.</p>}
            <ul className="list-disc list-inside space-y-1">
              {activitiesFor(session).map((note, index) => <li key={index}>{note}</li>)}
            </ul>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
