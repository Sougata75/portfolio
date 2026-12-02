import { supabase } from "@/lib/supabaseClient";
import { AuthInterface } from "@/typescript/interface/auth.interface";
import { create } from "zustand";
import { toast } from "sonner";
import {
  ProjectInterface,
} from "@/typescript/interface/project.interface";

export interface CommonStateInterface {
  // States
  languageBar: boolean;
  language: string | "en";
  skillRoute: "languages" | string ;

  currentSection: "#home" | string;
  authDialog: boolean;
  logInData: string | null;
  isLoginPending: boolean;
  menuOpener: boolean;
  projectPageTab: "preview" | "message" | "new";
  contactTabs: "preview" | "message" | "new";
  editDialog: boolean;
  editData: ProjectInterface | null;
  projectPreviewDialog: boolean;
  previewData: ProjectInterface | null;

  //Functions
  languageBarOpen: () => void;
  languageChanger: (data: string) => void;
  skillRouteChanger: (data: string) => void; 

  setCurrentSection: (data: string) => void;
  authDialogOpen: () => void;
  authDialogclose: () => void;
  logInFunction: (data: AuthInterface) => Promise<boolean>;
  getAccessToken: (token: string) => void;
  menuOpenFunction: () => void;
  projectPageTabChanger: (data: string) => void;
  contactTabChanger: (data:string) => void; 
  openEditDialog: (data?: ProjectInterface) => void;
  openProjectPreview: (data?: ProjectInterface) => void;
}

export const useCommon = create<CommonStateInterface>((set, get) => ({
  //States
  languageBar: false,
  language: "en",
  skillRoute: "languages",

  currentSection: "#home",
  authDialog: false,
  logInData: null,
  isLoginPending: false,
  menuOpener: false,
  projectPageTab: "preview",
  contactTabs: "preview",
  editDialog: false,
  projectPreviewDialog: false,
  previewData: null,
  editData: null,

  //functions
  languageBarOpen: () => {
    if (get().languageBar === false) {
      set({ languageBar: true });
    } else {
      set({ languageBar: false });
    }
  },
  languageChanger: (data) => {
    set({ language: data, languageBar: false });
  },
  skillRouteChanger: (data) => {
    set({skillRoute:data})
  },

  setCurrentSection: (data) => {
    set({currentSection: data});
  },
  authDialogOpen: () => {
    set({ authDialog: true });
  },
  authDialogclose: () => {
    set({ authDialog: false });
  },
  logInFunction: async (data) => {
    set({ isLoginPending: true });

    try {
      const response = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (!response) {
        console.log("Failed to log in `response error`");
      }

      const accessToken = response.data.session?.access_token;
      if (accessToken) {
        localStorage.setItem("userAccessToken", accessToken);
        document.cookie = `userAccessToken=${accessToken}; path=/`;
        set({ logInData: accessToken });
      }
      toast.success("Welcome Agent_47");
      return true;
    } catch (error: any) {
      toast.error("Login Failed", error.message);
      return false;
    } finally {
      set({ isLoginPending: false });
    }
  },
  getAccessToken: (token) => {
    set({ logInData: token });
  },
  menuOpenFunction: () => {
    if (get().menuOpener === false) {
      set({ menuOpener: true });
    } else {
      set({ menuOpener: false });
    }
  },
  projectPageTabChanger: (data) => {
    if (data === "preview") {
      set({ projectPageTab: "preview" });
    }

    if (data === "message") {
      set({ projectPageTab: "message" });
    }

    if (data === "new") {
      set({ projectPageTab: "new" });
    }
  },
  contactTabChanger: (data) => {

  },
  openEditDialog: (data) => {
    if (get().editDialog === false) {
      set({ editDialog: true, editData: data });
    } else {
      set({ editDialog: false, editData: null });
    }
  },
  openProjectPreview: (data) => {
    if (get().projectPreviewDialog === false) {
      set({ projectPreviewDialog: true, previewData: data });
    } else {
      set({ projectPreviewDialog: false, previewData: null });
    }
  },
}));
