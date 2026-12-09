import { StoreCartProvider } from '@/components/store/cart-context'

export default function LojaLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="p1-store min-h-screen bg-white text-[#0F172A]">
      <StoreCartProvider>{children}</StoreCartProvider>
    </div>
  )
}
