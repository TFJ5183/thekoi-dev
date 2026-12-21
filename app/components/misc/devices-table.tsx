import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  ServerIcon,
  ServerNasIcon,
  SmartphoneIcon,
  type LucideIcon,
} from "lucide-react"

// Device Typ
type Device = {
  name: string
  icon: LucideIcon
  os: string
  description: string
}

// Replace with your own gear.
const devices: Device[] = [
  {
    name: "UGREEN DXP2800",
    icon: ServerNasIcon,
    os: "UGREEN OS",
    description: "Runs Jellyfin, Tailscale, Adguard and NGNIX",
  },
  {
    name: "Hostiner VPS V2",
    icon: ServerIcon,
    os: "Ubuntu 24.04 with Dokploy",
    description:
      "For hosting own applications and some game servers like Minecarft",
  },
  {
    name: "S21 FE",
    icon: SmartphoneIcon,
    os: "Android 16 & One UI 8.0",
    description: "My day to day phone",
  },
]

// Component
export function DevicesTable() {
  return (
    <div className="w-full overflow-hidden rounded-lg">
      <Table>
        <TableCaption className="sr-only">
          Devices and servers I own
        </TableCaption>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-50">Device</TableHead>
            <TableHead>OS</TableHead>
            <TableHead className="hidden md:table-cell">Description</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {devices.map(({ name, icon: Icon, os, description }) => (
            <TableRow key={name}>
              <TableCell className="font-medium">
                <span className="flex items-center gap-2.5">
                  <Icon className="size-4 shrink-0 text-muted-foreground" />
                  {name}
                </span>
              </TableCell>
              <TableCell>
                <Badge variant="secondary" className="font-normal">
                  {os}
                </Badge>
              </TableCell>
              <TableCell className="hidden max-w-sm whitespace-normal text-muted-foreground md:table-cell">
                {description}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default DevicesTable
