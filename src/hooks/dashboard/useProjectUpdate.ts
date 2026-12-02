import { supabase } from "@/lib/supabaseClient";
import { ProjectAddInterface } from "@/typescript/interface/project.interface";
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface ProjectUpdatePayload {
  id: number;
  data: ProjectAddInterface;
}

export const useProjectUpdate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["project-update"],
    mutationFn: async ({ id, data }: ProjectUpdatePayload) => {
      const techStack = data.stack
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const implementationStack = data.implements
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const updatePayload: Record<string, unknown> = {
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
        isPublic: data.isPublic,
        isProduction: data.isProduction,
      };

      if (data.preview && data.preview.length > 0) {
        const file = data.preview[0];
        const fileExt = file.name.split(".").pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("project_thumbnails")
          .upload(fileName, file);

        if (uploadError) {
          throw new Error(`Image upload failed: ${uploadError.message}`);
        }

        const { data: publicUrlData } = supabase.storage
          .from("project_thumbnails")
          .getPublicUrl(fileName);

        updatePayload.preview_image = publicUrlData.publicUrl;
      }

      const { data: response, error: updateError } = await supabase
        .from("Projects")
        .update(updatePayload)
        .eq("id", id)
        .select()
        .single();

      if (updateError) {
        throw new Error(`Project update failed: ${updateError.message}`);
      }

      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects-list"] });
    },
  });
};