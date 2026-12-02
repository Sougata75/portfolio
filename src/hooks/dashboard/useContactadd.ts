import { supabase } from "@/lib/supabaseClient"
import { ContactFormInterface } from "@/typescript/interface/contact.interface"
import { useMutation } from "@tanstack/react-query"

export const useContactadd = () => {
    return useMutation({
        mutationKey: ["new-contact"],
        mutationFn: async(data:ContactFormInterface) => {
            const {data:ContactData, error} = await supabase.from("Contact").insert({
                email: data.email,
                contactNumber: data.contactNumber,
                linkedin: data.linkedin,
                github: data.github,
                twiter: data.twiter,
                discord: data.discord
            });

            if(error){
                throw new Error(error.message);
            }

            if(!ContactData){
                console.log("Somthing went wrong on contact hook");
            }

            return ContactData;
        }
    })
}