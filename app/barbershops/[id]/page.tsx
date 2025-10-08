import { db } from "@/app/_lib/prisma"
import { ChevronLeftIcon, MapPinIcon, MenuIcon, StarIcon } from "lucide-react"
import Image from "next/image"
import { Button } from "@/app/_components/ui/button"
import Link from "next/link"
import { notFound } from "next/navigation"
import ServiceItem from "@/app/_components/service-item"
import PhoneItem from "@/app/_components/phone-item"
import { Sheet, SheetTrigger } from "@/app/_components/ui/sheet"
import SidebarSheet from "@/app/_components/sidebar-sheet"
import header from "@/app/_components/header"
import BarberInfoDesktop from "@/app/_components/barber-info-desktop"

interface BarbershopPageProps {
  params: Promise<{ id: string }>
}

// helper pra serializar services
function serializeService(service: any) {
  return {
    ...service,
    price: Number(service.price), // Decimal -> number
    createdAt: service.createdAt.toISOString(),
    updatedAt: service.updatedAt.toISOString(),
  }
}

const BarbershopPage = async ({ params }: BarbershopPageProps) => {
  const { id } = await params

  const barbershop = await db.barberShop.findUnique({
    where: { id },
    include: { services: true },
  })

  if (!barbershop) {
    return notFound()
  }

  // gera uma versão "plain object" serializável
  const plainBarbershop = {
    ...barbershop,
    services: barbershop.services.map(serializeService),
    createdAt: barbershop.createdAt.toISOString(),
    updatedAt: barbershop.updatedAt.toISOString(),
  }

  return (
    <div>
      <div className="hidden lg:block">{header()}</div>
      <div className="lg:flex-col-2 lg:flex lg:justify-center lg:gap-x-10">
        <div className="lg:h-full lg:w-[758px]">
          <div className="relative h-[250px] w-full lg:mt-10 lg:h-[487px]">
            <Image
              alt={plainBarbershop.name}
              src={plainBarbershop.imageUrl}
              fill
              className="object-cover"
            />

            <Button
              size="icon"
              variant="secondary"
              className="absolute top-4 left-4"
              asChild
            >
              <Link href="/">
                <ChevronLeftIcon />
              </Link>
            </Button>

            <Sheet>
              <SheetTrigger className="lg:hidden" asChild>
                <Button
                  size="icon"
                  variant="secondary"
                  className="absolute top-4 right-4"
                >
                  <MenuIcon />
                </Button>
              </SheetTrigger>
              <SidebarSheet />
            </Sheet>
          </div>

          <div className="lg:flex-col-2 border-b border-solid p-5 lg:flex lg:justify-between lg:border-0 lg:px-0">
            <div>
              <h1 className="mb-3 text-xl font-bold lg:text-[30px]">
                {plainBarbershop.name}
              </h1>
              <div className="mb-2 flex items-center gap-2">
                <MapPinIcon className="fill-primary text-primary" size={18} />
                <p className="text-sm">{plainBarbershop.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 lg:hidden">
              <StarIcon className="fill-primary text-primary" size={18} />
              <p className="text-sm">4,9 (894 avaliações)</p>
            </div>

            {/* desktop */}
            <div className="bg-accent hidden items-center justify-center gap-y-[7px] rounded-[10px] px-5 py-[10px] lg:flex lg:flex-col">
              <h1 className="flex items-center gap-2 text-xl font-semibold">
                <StarIcon className="fill-primary text-primary" size={18} />
                4,9
              </h1>
              <p className="text-[12px]">(894 avaliações)</p>
            </div>
          </div>

          <div className="space-y-2 border-b border-solid p-5 lg:hidden">
            <h2 className="fonte-bold text-xs text-gray-400 uppercase">
              Sobre nós
            </h2>
            <p className="text-justify text-sm">
              {plainBarbershop.description}
            </p>
          </div>

          <div className="space-y-3 border-b border-solid p-5 lg:mb-[100px] lg:max-w-[758px] lg:border-0 lg:px-0">
            <h2 className="fonte-bold text-xs text-gray-400 uppercase">
              Serviços
            </h2>
            <div className="space-y-2 lg:grid lg:grid-cols-2 lg:space-y-0 lg:gap-x-5 lg:gap-y-3">
              {plainBarbershop.services.map((service) => (
                <ServiceItem
                  key={service.id}
                  service={service}
                  barberShop={{ name: plainBarbershop.name }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-3 p-5 lg:hidden">
            {/* usando index para garantir key unica */}
            {plainBarbershop.phones.map((phone, index) => (
              <PhoneItem key={`${phone}-${index}`} phone={phone} />
            ))}
          </div>
        </div>
        <div className="bg-accent mt-10 mr-[128px] hidden h-full w-[400px] rounded-2xl p-5 lg:block">
          <BarberInfoDesktop barberShop={plainBarbershop} />
        </div>
      </div>
    </div>
  )
}

export default BarbershopPage
