import { createServerFn } from '@tanstack/react-start'
import { departures } from './departures.server'

export const getDepartures = createServerFn({ method: 'GET' }).handler(
  async () => departures,
)
