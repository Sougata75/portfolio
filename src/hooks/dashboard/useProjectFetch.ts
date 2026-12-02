import { supabase } from "@/lib/supabaseClient"
import { ProjectInterface } from "@/typescript/interface/project.interface";
import { useQuery } from "@tanstack/react-query"

export const useProjectFetch = () => {
    return useQuery({
        queryKey: ["project_fetch"],
        queryFn: async() => {
            const {data:response, error:projectFetchError} = await supabase.from("Projects").select("*");

            if(projectFetchError){
                throw new Error(projectFetchError.message)
            }

            return response as ProjectInterface[];
        }
    })
}