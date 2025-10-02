import { useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { SlidersHorizontal } from "lucide-react"
import { Link } from "react-router"
import type { IServiceItem } from "./ServiceItem"
import ServiceItem, { ServiceMode } from "./ServiceItem"
import Service from "@/services/Service"
import Loading from "@/components/Loading"


export default function ExplorePage() {
  const [query, setQuery] = useState("")
  const [showFilter, setShowFilter] = useState(false)
  const [category, setCategory] = useState<string | undefined>(undefined)
  const [mode, setMode] = useState<string | undefined>(undefined)
  const [services, setServices] = useState<IServiceItem[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true)
      const services = await Service.instance.data.service.getAll()
      setServices(services.map(s => ({
        id: s.id!,
        name: s.name,
        provider: s.retailerName,
        address: "N/A",
        category: s.categoryName,
        mode: s.mode || ServiceMode.FLEXIBLE,
      })))
      setLoading(false)
    }

    fetchServices()
  }, [])

  // Filtering logic
  const filtered = services.filter((s) => {
    const matchesQuery =
      query === "" ||
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.provider.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = !category || s.category === category
    const matchesMode = !mode || s.mode === mode
    return matchesQuery && matchesCategory && matchesMode
  })

  if (loading) {
    return (
      <Loading />
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="p-4 border-b">
        <h1 className="text-lg font-semibold">Explore Services</h1>
        <p className="text-sm text-muted-foreground">
          Find services by name, provider, category, or mode
        </p>
      </header>

      {/* Main */}
      <main className="flex-1 p-4 space-y-4">
        {/* Search + filter toggle */}
        <div className="flex gap-2">
          <Input
            placeholder="Search services..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Button
            variant={showFilter ? "secondary" : "outline"}
            size="icon"
            onClick={() => setShowFilter((prev) => !prev)}
          >
            <SlidersHorizontal className="h-5 w-5" />
          </Button>
        </div>

        {/* Filters */}
        {showFilter && (
          <div className="space-y-2">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Home">Home</SelectItem>
                <SelectItem value="Wellness">Wellness</SelectItem>
                <SelectItem value="Auto">Auto</SelectItem>
                <SelectItem value="Legal">Legal</SelectItem>
                <SelectItem value="Education">Education</SelectItem>
              </SelectContent>
            </Select>

            <Select value={mode} onValueChange={setMode}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select service mode" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Modes</SelectItem>
                <SelectItem value="store">At Store</SelectItem>
                <SelectItem value="home">At Home</SelectItem>
                <SelectItem value="flexible">Flexible</SelectItem>
                <SelectItem value="online">Online</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        <Separator />

        {/* Results */}
        <div className="space-y-4 flex-1 flex flex-col gap-2">
          {filtered.length === 0 && (
            <p className="text-sm text-muted-foreground">No results found.</p>
          )}

          {filtered.map((item) => {
            return (
              <Link key={item.id} to={`/services/${item.id}/bookings/new`}>
                <ServiceItem service={item} />
              </Link>
            )
          })}
        </div>
      </main>
    </div>
  )
}
