import { dateFormatter } from '@/config/config'
import type { FetchAlbumsError, FetchError } from '@/models/models'

function getStatusCode(error: unknown): string {
  if (typeof error !== 'object' || error === null || !('statusCode' in error)) {
    return ''
  }

  const { statusCode } = error
  return typeof statusCode === 'number' || typeof statusCode === 'string' ? String(statusCode) : ''
}

export function formatDate(date: string): string {
  return dateFormatter.format(new Date(date))
}

export function toFetchAlbumsError(error: unknown): FetchAlbumsError {
  return toFetchError(error)
}

export function toFetchError(error: unknown): FetchError {
  return {
    message: error instanceof Error ? error.message : String(error),
    statusCode: getStatusCode(error),
  }
}
