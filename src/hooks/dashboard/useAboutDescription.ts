import { supabase } from "@/lib/supabaseClient"
import { DescriptionInterface } from "@/typescript/interface/about.descriptionInterface"
import { useMutation } from "@tanstack/react-query"

export const useAboutDescription = () => {
    return useMutation({
        mutationKey: ["add-description"],
        mutationFn: async(data:DescriptionInterface) => {

            const {data:response , error} = await supabase.from("About").insert({
                en: data.dscEn,
                jp: data.dscJp,
                hi: data.dscHi,
                bn: data.dscBn,
            });

            if(error){
                console.log("error on 'useAboutDescription':",error.message);
                throw new  Error(error.message)
            }

            if(!response){
                throw new Error("Failed");
            }

            return response;
        }
    })
}