"use client";

import { supabase } from "@/lib/supabaseClient";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const useLogOut = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["log-out"],
    mutationFn: async () => {
      const { error } = await supabase.auth.signOut();

      if (error) {
        toast.error("Logout failed! Please try again");
        throw new Error(error.message || "Logout failed");
      }

      localStorage.removeItem("userAccessToken");
      document.cookie = "userAccessToken=; path=/; max-age=0; SameSite=Lax";
    },
    onSuccess: () => {
      queryClient.clear();
      router.replace("/");
      router.refresh();
      toast.success("Logged out");
    },
  });
};
