import { createFileRoute } from '@tanstack/react-router'
import { getDepartures } from '../departures.functions'

export const Route = createFileRoute('/')({
  loader: () => getDepartures(),
  component: DeparturesBoard,
})

function DeparturesBoard() {
  const trains = Route.useLoaderData()
  return (
    <main className="station">
      <header className="station-header">
        <div className="station-name">Alder Central</div>
        <span className="station-code">ALC</span>
      </header>
      <section aria-labelledby="heading">
        <div className="board-heading">
          <h1 id="heading">Departures</h1>
          <p>Sample timetable · Local time</p>
        </div>
        <table className="board">
          <thead>
            <tr>
              <th scope="col">Time</th>
              <th scope="col">Destination</th>
              <th scope="col">Platform</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {trains.map(({ time, service, destination, platform, status }) => (
              <tr key={service}>
                <td><time dateTime={time}>{time}</time></td>
                <td><strong>{destination}</strong><small>{service}</small></td>
                <td><span className="platform">{platform}</span></td>
                <td><span className="status" data-status={status}>{status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  )
}
