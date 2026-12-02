export interface projectInteface {
  id: number;
  name: string;
  description: string;
  stack: string[];
  git: string;
  liveUrl: string;
}

export const allProjects: projectInteface[] = [
  {
    id:1,
    name: "Blog App",
    description: "TechBlog is a lightweight, frontend-focused blog application engineered to demonstrate core React fundamentals. Built strictly with TypeScript for type safety, it features seamless client-side navigation using React Router DOM. Component state and asynchronous data fetching are handled entirely through native useState and useEffect hooks, dynamically rendering content pulled from a third-party REST API.",
    stack: ["React","TypeScript","React-router-dom","RestAPI","useState","useEffect","Tailwind"],
    git: "https://github.com/Sougata75/Blog-App-React_Assignment-2.git",
    liveUrl: "https://blog-app-react-assignment-2.vercel.app/",
  },
  {
    id:2,
    name: "Student Management CRM",
    description: "A full-stack Student Management CRM engineered with secure Role-Based Access Control (RBAC). The application dynamically routes users to dedicated Admin or Student dashboards upon authentication. Built with React and TypeScript, it leverages the Context API for global state management and React Hook Form for seamless data entry. Admins can execute complex CRUD operations, manage courses, and control user permissions, while students can track their academic details—all seamlessly powered by an Appwrite backend.",
    stack: ["React","TypeScript","React-router-dom","Yup","Appwrite","ContextAPI","Tailwind","Material UI"],
    git: "https://github.com/Sougata75/Student_Management_DashBoard_Assingment_3.git",
    liveUrl: "https://student-management-dash-board-assin-sand.vercel.app/",
  },
  {
    id:3,
    name: "Flight Reservation System",
    description: "A comprehensive airline reservation platform featuring distinct portals for passengers and administrators. Users can book round-trip or one-way flights, dynamically manage seat assignments post-reservation, complete web check-ins, and generate digital boarding passes. The admin dashboard offers advanced CRUD capabilities for flight scheduling, centralized booking management, and real-time revenue analytics. Engineered with Next.js and TypeScript, the application leverages TanStack Query and Redux Toolkit for sophisticated state management, alongside React Hook Form and Zod for rigorous data validation. The interface is highly polished using shadcn/ui and Magic UI components",
    stack: ["Next","TypeScript","Supabase","Redux toolkit","Tanstack Query","Zod","Tailwind","Shadcn UI"],
    git: "https://github.com/Sougata75/Flight-reservation-system.git",
    liveUrl: "https://flight-reservation-system-alpha.vercel.app/",
  },
  {
    id:4,
    name: "Weather & Joke App",
    description: "A comprehensive airline reservation platform featuring distinct portals for passengers and administrators. Users can book round-trip or one-way flights, dynamically manage seat assignments post-reservation, complete web check-ins, and generate digital boarding passes. The admin dashboard offers advanced CRUD capabilities for flight scheduling, centralized booking management, and real-time revenue analytics. Engineered with Next.js and TypeScript, the application leverages TanStack Query and Redux Toolkit for sophisticated state management, alongside React Hook Form and Zod for rigorous data validation. The interface is highly polished using shadcn/ui and Magic UI components",
    stack: ["React","TypeScript","RestAPI","useEffect","useState","Tailwind"],
    git: "https://github.com/Sougata75/Weather-and-Joke-App-Assignement-2-ReactJS.git",
    liveUrl: "https://weather-and-joke-app-assignement-2.vercel.app/",
  },
];
