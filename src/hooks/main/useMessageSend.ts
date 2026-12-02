import { supabase } from "@/lib/supabaseClient"
import { MessageFormData } from "@/typescript/interface/message.interface"
import { useMutation } from "@tanstack/react-query"
import { error } from "console"
import { email } from "zod"

export const useMessageSend = () => {
    return useMutation({
        mutationKey: ["message-send"],
        mutationFn: async(data:MessageFormData) => {

            const {data:messageData , error} = await supabase.from("messages").insert({
                name: data.name,
                email: data.email,
                subject: data.subject,
                message: data.message
            });

            if(error){
                throw new Error(error.message);
            };

            if(!messageData){
                console.log("Somthing going wrong on useMessageSend hook");
            };

            return messageData;
        }
    })
}