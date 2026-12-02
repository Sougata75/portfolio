import { supabase } from "@/lib/supabaseClient";
import { ProjectAddInterface } from "@/typescript/interface/project.interface";
import { useMutation } from "@tanstack/react-query";

export const useProjectUpload = () => {
  return useMutation({
    mutationKey: ['project-upload'],
    mutationFn: async (data: ProjectAddInterface) => {
      
      const techStack = data.stack.split(',').map(s => s.trim());
      const implementationStack = data.implements.split(',').map(s => s.trim());
      
      let imageUrl = null;

      if (data.preview && data.preview.length > 0) {
        const file = data.preview[0];
        
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('project_thumbnails')
          .upload(filePath, file);

        if (uploadError) {
          throw new Error(`Image upload failed: ${uploadError.message}`);
        }

        const { data: publicUrlData } = supabase.storage
          .from('project_thumbnails')
          .getPublicUrl(filePath);
          
        imageUrl = publicUrlData.publicUrl;
      }

      const { data: insertData, error: insertError } = await supabase
        .from("Projects")
        .insert({
          title: data.title,
          overview: data.overview,
          problem_statement: data.problem_statement,
          decisions: data.decision, 
          key_features: data.key_features,
          outcome_roadmap: data.outcome,
          tech_stack: techStack,
          tech_implements: implementationStack,
          git_url: data.git_url,
          live_url: data.live_url,
          preview_image: imageUrl, 
          isPublic: data.isPublic,
          isProduction: data.isProduction
        });

      if (insertError) {
        throw new Error(`Database insert failed: ${insertError.message}`);
      }

      return insertData;
    }
  });
}