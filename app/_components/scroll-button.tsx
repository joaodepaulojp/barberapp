"use client"

import React, { useState, useEffect } from "react"
import { Button } from "./ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

interface ScrollButtonProps {
  targetId: string // ID da div que será rolada
  direction?: "left" | "right" // Direção do scroll
  scrollAmount?: number // Quantos pixels o scroll anda
  className?: string // Classes extras para o botão
}

export default function ScrollButton({
  targetId,
  direction = "right",
  scrollAmount = 300,
  className = "",
}: ScrollButtonProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleScroll = () => {
    const container = document.getElementById(targetId)
    if (container) {
      container.scrollBy({
        left: direction === "right" ? scrollAmount : -scrollAmount,
        behavior: "smooth",
      })
    }
  }

  const updateVisibility = () => {
    const container = document.getElementById(targetId)
    if (!container) return

    if (direction === "left") {
      setIsVisible(container.scrollLeft > 0)
    } else {
      setIsVisible(
        container.scrollLeft + container.clientWidth < container.scrollWidth,
      )
    }
  }

  useEffect(() => {
    const container = document.getElementById(targetId)
    if (!container) return

    // Atualiza visibilidade ao montar
    updateVisibility()

    // Atualiza ao rolar
    container.addEventListener("scroll", updateVisibility)

    // Atualiza ao redimensionar a tela
    window.addEventListener("resize", updateVisibility)

    return () => {
      container.removeEventListener("scroll", updateVisibility)
      window.removeEventListener("resize", updateVisibility)
    }
  }, [targetId])

  return (
    <Button
      onClick={handleScroll}
      className={`flex h-[55px] w-[55px] cursor-pointer items-center justify-center rounded-full border-2 bg-[#141518] hover:bg-gray-700 ${className} ${!isVisible ? "hidden" : ""}`}
    >
      {direction === "right" ? (
        <ChevronRightIcon style={{ width: 32, height: 32 }} />
      ) : (
        <ChevronLeftIcon style={{ width: 32, height: 32 }} />
      )}
    </Button>
  )
}
