import { BarberShop } from "@prisma/client"
import Image from "next/image"
import { Card, CardContent } from "./ui/card"
import { Avatar, AvatarImage } from "./ui/avatar"
import PhoneItem from "./phone-item"
import Link from "next/link"

interface BarberInfoDesktopProps {
  barberShop: {
    name: string
    imageUrl: string
    address: string
    description: string
    phones: string[]
  }
}

const BarberInfoDesktop = ({ barberShop }: BarberInfoDesktopProps) => {
  const openingHours = [
    { day: "Segunda-feira", hours: "08:00 - 18:00" },
    { day: "Terça-feira", hours: "08:00 - 18:00" },
    { day: "Quarta-feira", hours: "08:00 - 18:00" },
    { day: "Quinta-feira", hours: "08:00 - 18:00" },
    { day: "Sexta-feira", hours: "08:00 - 18:00" },
    { day: "Sábado", hours: "09:00 - 16:00" },
    { day: "Domingo", hours: "Fechado" },
  ]

  return (
    <div>
      <div className="relative mt-6 flex h-[180px] w-full items-end">
        <Image
          alt={`Mapa da Barbearia ${barberShop.name}`}
          src="/banner-map.png"
          fill
          className="rounded-xl object-cover"
        />

        <Card className="z-50 mx-5 mb-3 w-full rounded-xl py-4">
          <CardContent className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={barberShop.imageUrl} />
            </Avatar>
            <div>
              <h3 className="font-bold">{barberShop.name}</h3>
              <p className="text-xs">{barberShop.address}</p>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="relative mt-5 mb-5 space-y-5">
        <div className="space-y-2 border-b border-solid border-gray-950 pb-5">
          <h2 className="z-50fonte-bold text-xs text-gray-400 uppercase">
            Sobre nós
          </h2>
          <p className="text-justify text-sm">{barberShop.description}</p>
        </div>
        <div className="space-y-3 border-b border-solid border-gray-950 pb-5">
          {/* usando index para garantir key unica */}
          {barberShop.phones.map((phone, index) => (
            <PhoneItem key={`${phone}-${index}`} phone={phone} />
          ))}
        </div>
        <div className="mt-5 grid gap-y-2 border-b border-solid border-gray-950 pb-5">
          {openingHours.map(({ day, hours }) => (
            <div key={day} className="flex justify-between">
              <span className="font-medium">{day}</span>
              <span>{hours}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          <p>Em parceria com</p>
          <Link href="/">
            <Image
              src="/logo-fsw.png"
              alt="FSW Barber"
              height={18}
              width={120}
            />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default BarberInfoDesktop
