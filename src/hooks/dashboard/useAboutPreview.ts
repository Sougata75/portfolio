import { supabase } from "@/lib/supabaseClient"
import { AboutDescriptionInterface } from "@/typescript/interface/about.descriptionInterface";
import { useQuery } from "@tanstack/react-query"

export const useAboutPreview = () => {
    return useQuery({
        queryKey: ["get_about"],
        queryFn: async() => {
            const {data:aboutDescription, error} = await supabase.from("About").select("*").single();

            if(error){
                console.log("Error on fetcting about:",error.message);
                throw new Error(error.message);
            }

            if(!aboutDescription){
                throw new Error("Failed to fetch about description");
            }

            return aboutDescription as AboutDescriptionInterface;
        }
    })
}