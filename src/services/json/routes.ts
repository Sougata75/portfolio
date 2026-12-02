import { Cloud, Code2, ContactIcon, Layers3, LayoutDashboard, LucideBookOpenText, LucideIcon, Notebook, NotepadText, School, Server, Settings2 } from "lucide-react";

export interface CommonRoutesInterface {
    pathName: string;
    path: string;
    icon: LucideIcon;
}

export const sideBarRoutes: CommonRoutesInterface[] = [
    {
        pathName: "Contact",
        path: "#contact",
        icon: ContactIcon
    },
    {
        pathName: "Projects",
        path: "#projects",
        icon: NotepadText
    },
    {
        pathName: "Expertise",
        path: "#expertise",
        icon: LucideBookOpenText
    },
    {
        pathName: "Education",
        path: "#education",
        icon: School
    },
    {
        pathName: "Info",
        path: "#info",
        icon: Notebook
    },
    {
        pathName: "Home",
        path: "#home",
        icon: LayoutDashboard
    },   
]

export const sideBarRoutesForMobile: CommonRoutesInterface[] = [
    {
        pathName: "Home",
        path: "#home",
        icon: LayoutDashboard
    },
    {
        pathName: "Info",
        path: "#info",
        icon: Notebook
    },
    {
        pathName: "Education",
        path: "#education",
        icon: School
    },
    {
        pathName: "Expertise",
        path: "#expertise",
        icon: LucideBookOpenText
    },
    {
        pathName: "Projects",
        path: "#projects",
        icon: NotepadText
    },
    {
        pathName: "Contact",
        path: "#contact",
        icon: ContactIcon
    },
    
    
    
    
       
]

export const sideBarRoutesForAdmin: CommonRoutesInterface[] = [
    {
        pathName: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard
    },
    {
        pathName: "Projects",
        path: "/dashboard/projects",
        icon: Notebook
    },
    {
        pathName: "Contact",
        path: "/dashboard/contact",
        icon: ContactIcon
    },
    {
        pathName: "Settings",
        path: "/dashboard/settings",
        icon: Settings2
    }
]

export interface SkillRoutesInterface { 
        option: string;
        icon: LucideIcon;
        bg: string;
    }

export const skillRoutes: SkillRoutesInterface[] = [
    { 
        option:"languages",
        icon: Code2,
        bg: "#000000"
    }
    ,
    { 
        option:"frontend",
        icon: Layers3,
        bg: "#00bcff"
    }
    ,
    { 
        option:"backend",
        icon: Server,
        bg: "#a684ff"
    }
    ,
    { 
        option:"devops",
        icon: Cloud,
        bg: "#ffb900"
    }
];

