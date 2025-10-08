"use client"

import { signOut, useSession } from "next-auth/react"
import { Avatar, AvatarImage } from "./ui/avatar"
import { Dialog, DialogContent, DialogTrigger } from "./ui/dialog"
import { Button } from "./ui/button"
import { LogInIcon, LogOutIcon } from "lucide-react"
import SignInDialog from "./sign-in-dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import { DropdownMenuSeparator } from "@radix-ui/react-dropdown-menu"

const DesktopLogin = () => {
  const { data } = useSession()

  const handleLogOutClick = () => signOut()
  return (
    <div className="flex items-center justify-between gap-3">
      {data?.user ? (
        <div className="ml-3 flex cursor-pointer items-center gap-2">
          <Avatar>
            <AvatarImage src={data?.user?.image ?? ""} />
          </Avatar>
          <div>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <p className="cursor-pointer font-bold">{data.user.name}</p>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Button
                    className="cursor-pointer justify-start gap-2"
                    variant="ghost"
                    onClick={handleLogOutClick}
                  >
                    <LogOutIcon size={18} />
                    Sair da Conta
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      ) : (
        <>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="mr-4">
                Login
                <LogInIcon />
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[90%]">
              <SignInDialog />
            </DialogContent>
          </Dialog>
        </>
      )}
    </div>
  )
}

export default DesktopLogin
