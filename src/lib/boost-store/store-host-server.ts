import { headers } from 'next/headers'
import {
  STORE_HOST_HEADER,
  isStoreHostname,
} from '@/lib/boost-store/store-host'

/** True when the request is served for store.padel1.app (proxy header or Host). */
export async function isStoreHostRequest(): Promise<boolean> {
  const h = await headers()
  if (h.get(STORE_HOST_HEADER) === '1') return true
  const host = h.get('x-forwarded-host') || h.get('host')
  return isStoreHostname(host)
}
