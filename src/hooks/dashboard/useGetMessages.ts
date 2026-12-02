import { supabase } from "@/lib/supabaseClient"
import { MessageInterface } from "@/typescript/interface/message.interface";
import { useQuery } from "@tanstack/react-query"

export const useGetMessages = () => {
    return useQuery({
        queryKey: ["get-messages"],
        queryFn: async() => {
            const {data:messagesData , error} = await supabase.from("messages").select("*");

            if(error){
                throw new Error(error.message);
            };

            if(!messagesData){
                console.log("Somthing going wrong on useGetMessages hook");
            };

            return messagesData as MessageInterface[];
        }
    })
}