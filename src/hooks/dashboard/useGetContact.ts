import { supabase } from "@/lib/supabaseClient"
import { ContactInterface } from "@/typescript/interface/contact.interface";
import { useQuery } from "@tanstack/react-query"

export const useGetContact = () => {
    return useQuery({
        queryKey: ["get-contact"],
        queryFn: async() => {
            const {data:contactDetails, error} = await supabase.from("Contact").select("*").single();
            
            if(error){
                throw new Error(error.message);
            }

            if(!contactDetails){
                console.log("Failed to fetch contact details");
            }

            return contactDetails as ContactInterface;
        }
    })
}