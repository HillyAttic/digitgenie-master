import { redirect } from 'next/navigation'
import './themes.css'
import HomePrototype from './HomePrototype'

export default async function PrototypeHomePage({
  searchParams,
}: {
  searchParams: Promise<{ variant?: string }>
}) {
  const params = await searchParams
  if (params.variant === 'latest') redirect('/homepages/latest.htm')
  return <HomePrototype variant={params.variant} />
}
