import { createFileRoute, Link } from '@tanstack/react-router'
import { getDepartures } from '../departures.functions'

export const Route = createFileRoute('/')({
  validateSearch: (search: Record<string, unknown>): { destination?: string } => ({
    destination: typeof search.destination === 'string' ? search.destination : undefined,
  }),
  loader: () => getDepartures(),
  component: DeparturesBoard,
})

function DeparturesBoard() {
  const trains = Route.useLoaderData()
  const { destination } = Route.useSearch()
  const destinations = [...new Set(trains.map((train) => train.destination))].sort()
  const visibleTrains = destination
    ? trains.filter((train) => train.destination === destination)
    : trains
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
        <nav className="destinations" aria-label="Filter by destination">
          <Link
            to="/"
            search={{ destination: undefined }}
            activeOptions={{ exact: true, includeSearch: true, explicitUndefined: true }}
          >
            All trains
          </Link>
          {destinations.map((station) => (
            <Link
              key={station}
              to="/"
              search={{ destination: station }}
              activeOptions={{ exact: true, includeSearch: true }}
            >
              {station}
            </Link>
          ))}
        </nav>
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
            {visibleTrains.map(({ time, service, destination, platform, status }) => (
              <tr key={service}>
                <td><time dateTime={time}>{time}</time></td>
                <td><strong>{destination}</strong><small>{service}</small></td>
                <td><span className="platform">{platform}</span></td>
                <td><span className="status" data-status={status}>{status}</span></td>
              </tr>
            ))}
            {visibleTrains.length === 0 && (
              <tr><td colSpan={4}>No trains to this destination.</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </main>
  )
}
