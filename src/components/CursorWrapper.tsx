"use client"

import { useRef } from "react"
import TargetCursor from "./TargetCursor";

function CursorWrapper({children}:{children: React.ReactNode}) {

    const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="relative flex flex-col flex-1 w-full min-h-screen">
        {children}

        
    </div>
  )
}

export default CursorWrapper