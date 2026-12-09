import { StoreCartProvider } from '@/components/store/cart-context'
import { StoreHostProvider } from '@/lib/boost-store/store-host-context'
import { isStoreHostRequest } from '@/lib/boost-store/store-host-server'

export default async function LojaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const ssrStoreHost = await isStoreHostRequest()
  return (
    <div className="p1-store min-h-screen bg-white text-[#0F172A]">
      <StoreHostProvider ssrStoreHost={ssrStoreHost}>
        <StoreCartProvider>{children}</StoreCartProvider>
      </StoreHostProvider>
    </div>
  )
}
