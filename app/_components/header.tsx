import { Button } from "./ui/button"
import { Card, CardContent } from "./ui/card"
import Image from "next/image"
import { CalendarIcon, MenuIcon } from "lucide-react"
import { Sheet, SheetTrigger } from "./ui/sheet"
import SidebarSheet from "./sidebar-sheet"
import Link from "next/link"
import DesktopLogin from "./desktop-login"

const header = () => {
  return (
    <Card className="rounded-0xl p-0">
      <CardContent className="flex flex-row items-center justify-between p-5 lg:px-[128px]">
        <Link href="/">
          <Image src="/logo-fsw.png" alt="FSW Barber" height={18} width={120} />
        </Link>

        <p className="text-xs text-gray-600">
          Desenvolved by{" "}
          <span className="font-bold text-gray-400">João de Paulo</span>
          <br />
          <Link href="https://joaodepaulo.vercel.app" className="hover:underline">
            Acesse:{" "}
            <span className="font-bold text-gray-400">
              joaodepaulo.vercel.app
            </span>
          </Link>
        </p>

        <Sheet>
          <SheetTrigger className="lg:hidden" asChild>
            <Button size="icon" variant="secondary">
              <MenuIcon />
            </Button>
          </SheetTrigger>
          <SidebarSheet />
        </Sheet>

        {/* mostrar apenas no desktop */}
        <div className="hidden gap-6 lg:flex lg:items-center">
          <Button className="justify-start gap-2" variant="ghost" asChild>
            <Link href="/bookings">
              <CalendarIcon size={18} />
              Agendamentos
            </Link>
          </Button>
          <DesktopLogin />
        </div>
      </CardContent>
    </Card>
  )
}

export default header
