import { Store, Home, MapPin, Laptop } from "lucide-react"

export interface IServiceItem {
  id: string
  name: string
  provider: string
  address: string
  category: string
  mode: ServiceMode
}

export enum ServiceMode {
  STORE = "store",
  HOME = "home",
  FLEXIBLE = "flexible",
  ONLINE = "online",
}

const modeConfig: Record<
  ServiceMode,
  { label: string; icon: React.ElementType; className: string }
> = {
  [ServiceMode.STORE]: {
    label: "At Store",
    icon: Store,
    className:
      "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  },
  [ServiceMode.HOME]: {
    label: "At Home",
    icon: Home,
    className:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  },
  [ServiceMode.FLEXIBLE]: {
    label: "Flexible",
    icon: MapPin,
    className:
      "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  },
  [ServiceMode.ONLINE]: {
    label: "Online",
    icon: Laptop,
    className:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  },
}

export default function ServiceItem({ service }: { service: IServiceItem }) {
  const { label, icon: Icon, className } = modeConfig[service.mode]
  return (
    <div
      className="p-4 border rounded-lg bg-card shadow-sm"
    >
      <h2 className="font-semibold">{service.name}</h2>
      <p className="text-sm text-muted-foreground">
        {service.provider}
      </p>
      <p className="text-sm">{service.address}</p>

      <div className="flex gap-2 mt-2">
        <span className="inline-block text-xs px-2 py-1 rounded bg-muted">
          {service.category}
        </span>
        <span
          className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded ${className}`}
        >
          <Icon className="h-3 w-3" />
          {label}
        </span>
      </div>
    </div>
  )
}