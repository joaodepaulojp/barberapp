import header from "./_components/header"
import { Button } from "./_components/ui/button"
import Image from "next/image"
import { db } from "./_lib/prisma"
import BarberShopItem from "./_components/barbershop-item"
import { QuickSearchOptions } from "./_constants/quickSearch"
import BookingItem from "./_components/booking-item"
import Search from "./_components/search"
import Link from "next/link"
import { authOptions } from "./_lib/auth"
import { getServerSession } from "next-auth"
import { ptBR } from "date-fns/locale"
import { format } from "date-fns"
import { getConfirmedBookings } from "./_data/get-confirmed-bookings"
import ScrollButton from "./_components/scroll-button"
import React from "react"

const Home = async () => {
  const session = await getServerSession(authOptions)
  // db connection
  const barbershops = await db.barberShop.findMany({})
  const popularBarbershops = await db.barberShop.findMany({
    orderBy: { name: "desc" },
  })
  //console.log({barbershops})

  const confirmedBookings = await getConfirmedBookings()

  return (
    <div>
      {header()}
      <div className="p-5">
        <div className="lg:hidden">
          <h2 className="text-xl font-bold">
            Olá, {session?.user ? session.user.name : "Bem Vindo"}!
          </h2>
          <p>
            <span className="capitalize">
              {format(new Date(), "EEEE, dd ", { locale: ptBR })}
            </span>
            de
            <span className="capitalize">
              {format(new Date(), " MMMM", { locale: ptBR })}
            </span>
          </p>

          <div className="mt-6">
            <Search />
          </div>
        </div>

        {/* mostrar apenas no desktop */}
        <div className="relative hidden h-[463px] w-full items-center md:hidden lg:flex lg:justify-center">
          <Image
            src="/background-desktop.jpg"
            alt="background-desktop"
            fill
            className="object-cover object-top opacity-30 grayscale"
          />
          <div className="relative z-10 mt-16 ml-[128px] h-[335px] w-[440px]">
            <h2 className="text-xl font-bold">
              Olá, {session?.user ? session.user.name : "Bem Vindo"}!
            </h2>
            <p>
              <span className="capitalize">
                {format(new Date(), "EEEE, dd ", { locale: ptBR })}
              </span>
              de
              <span className="capitalize">
                {format(new Date(), " MMMM", { locale: ptBR })}
              </span>
            </p>
            <div className="mt-6">
              <Search />
            </div>

            <div className="mt-[46px]">
              {confirmedBookings.length > 0 && (
                <>
                  {/*Booking item*/}
                  <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase">
                    Agendamentos
                  </h2>

                  <div
                    id="divAgendamentos"
                    className="flex gap-3 overflow-x-auto [&::-webkit-scrollbar]:hidden"
                  >
                    {confirmedBookings.map((booking) => (
                      <BookingItem
                        key={booking.id}
                        booking={JSON.parse(JSON.stringify(booking))}
                      />
                    ))}
                    <ScrollButton
                      targetId="divAgendamentos"
                      direction="right"
                      className="absolute top-3/4 right-[-30px] z-10 -translate-y-1/2"
                    />
                    <ScrollButton
                      targetId="divAgendamentos"
                      direction="left"
                      className="absolute top-3/4 left-[-30px] z-10 -translate-y-1/2"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="relative ml-[128px] h-[335px] w-[617px]">
            <h2 className="mt-6 mb-3 text-xl font-bold text-gray-400 uppercase">
              Recomendados
            </h2>
            <div
              id="divRecomendados"
              className="flex gap-4 overflow-auto [&::-webkit-scrollbar]:hidden"
            >
              {barbershops.map((barberShop) => (
                <BarberShopItem key={barberShop.id} barberShop={barberShop} />
              ))}
            </div>
            <ScrollButton
              targetId="divRecomendados"
              direction="right"
              className="absolute top-1/2 right-[-30px] z-10 -translate-y-1/2"
            />
            <ScrollButton
              targetId="divRecomendados"
              direction="left"
              className="absolute top-1/2 left-[-30px] z-10 -translate-y-1/2"
            />
          </div>
        </div>

        <div className="mt-6 flex gap-3 overflow-x-scroll lg:hidden [&::-webkit-scrollbar]:hidden">
          {QuickSearchOptions.map((option) => (
            <Button
              className="gap-2"
              variant="secondary"
              key={option.title}
              asChild
            >
              <Link href={`/barbershops?service=${option.title}`}>
                <Image
                  src={option.imageUrl}
                  alt={option.title}
                  width={16}
                  height={16}
                />
                {option.title}
              </Link>
            </Button>
          ))}
        </div>

        <div className="relative mt-6 h-[150px] w-full lg:hidden">
          <Image
            alt="Agende nos melhores"
            src="/banner-01.png"
            fill
            className="rounded-xl object-cover"
          />
        </div>

        {confirmedBookings.length > 0 && (
          <>
            {/*Booking item*/}
            <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase lg:hidden">
              Agendamentos
            </h2>

            <div className="flex gap-3 overflow-x-auto lg:hidden [&::-webkit-scrollbar]:hidden">
              {confirmedBookings.map((booking) => (
                <BookingItem
                  key={booking.id}
                  booking={JSON.parse(JSON.stringify(booking))}
                />
              ))}
            </div>
          </>
        )}

        <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase lg:hidden">
          Recomendados
        </h2>
        <div className="flex gap-4 overflow-auto lg:hidden [&::-webkit-scrollbar]:hidden">
          {barbershops.map((barberShop) => (
            <BarberShopItem key={barberShop.id} barberShop={barberShop} />
          ))}
        </div>

        <div className="relative">
          <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase lg:mt-10 lg:ml-[128px] lg:text-xl">
            Populares
          </h2>
          <div
            id="divPopulares"
            className="flex gap-4 overflow-auto lg:mx-[128px] [&::-webkit-scrollbar]:hidden"
          >
            {popularBarbershops.map((barberShop) => (
              <BarberShopItem key={barberShop.id} barberShop={barberShop} />
            ))}
          </div>
          {/* envolvi na div para aparecer somente em desktop */}
          <div className="hidden lg:block">
            <ScrollButton
              targetId="divPopulares"
              direction="right"
              className="absolute top-1/2 right-25 z-10 -translate-y-1/2"
            />
            <ScrollButton
              targetId="divPopulares"
              direction="left"
              className="absolute top-1/2 left-25 z-10 -translate-y-1/2"
            />
          </div>
        </div>

        {/* mostrar apenas no desktop */}
        <div className="relative mb-[100px] hidden lg:block">
          <h2 className="mt-6 mb-3 text-xs font-bold text-gray-400 uppercase lg:mt-10 lg:ml-[128px] lg:text-xl">
            Mais Visitados
          </h2>
          <div
            id="divMaisVisitados"
            className="flex gap-4 overflow-auto lg:mx-[128px] [&::-webkit-scrollbar]:hidden"
          >
            {barbershops.map((barberShop) => (
              <BarberShopItem key={barberShop.id} barberShop={barberShop} />
            ))}
          </div>
          <ScrollButton
            targetId="divMaisVisitados"
            direction="right"
            className="absolute top-1/2 right-25 z-10 -translate-y-1/2"
          />
          <ScrollButton
            targetId="divMaisVisitados"
            direction="left"
            className="absolute top-1/2 left-25 z-10 -translate-y-1/2"
          />
        </div>
      </div>
    </div>
  )
}

export default Home
