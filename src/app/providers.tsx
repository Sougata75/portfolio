"use client"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react";
import { Toaster } from "sonner";

 function Providers({children}:{children: React.ReactNode}) {

    const [queryClient] = useState(() => new QueryClient());


  return (
    <div>
        <QueryClientProvider client={queryClient}>
                {children}
                <Toaster position="top-right"/>
        </QueryClientProvider>
    </div>
  )
}

export default Providers