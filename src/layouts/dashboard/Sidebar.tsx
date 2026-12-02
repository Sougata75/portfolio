"use client";

import { useLogOut } from "@/hooks/auth/useLogOut";
import { sideBarRoutesForAdmin } from "@/services/json/routes";
import { useCommon } from "@/store/useCommon";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Sidebar() {

  const currentRoute = usePathname();
  const {mutate:logOutFunc, isPending} = useLogOut();

  return (
    <div className="w-full h-full flex flex-col items-center justify-between  py-25 bg-black">
      <div className="w-full h-[40%] flex flex-col gap-2.5 items-center pt-5">
        <div className="bg-gray-900 rounded-xl cursor-target">
          <div className="w-25 h-25 rounded-xl bg-cover bg-center bg-no-repeat" style={{backgroundImage: `url('/self.png')`, backgroundSize: "100%", backgroundPosition: "50% -40%"}}></div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <h1 className="text-white text-lg cursor-target px-2">Sougata Bhunia</h1>
        <p className="text-gray-400 text-sm cursor-target px-2">Frontend Engineer</p>
        </div>
      </div>
      <div className="flex flex-col gap-5 pb-15">
        {sideBarRoutesForAdmin.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              href={item.path}
              className={`${item.path === currentRoute ? "text-white" : "text-gray-500"} p-2 px-10 text-lg flex gap-5 hover:text-gray-400 transition-all duration-500 cursor-target`}
            >
              {Icon && <Icon />}
              {item.pathName}
            </Link>
          );
        })}
      </div>
      <div className="justify-center flex flex-col gap-5">
        <Link href={"/"} className="text-black font-semibold bg-white p-2 px-15 rounded-lg cursor-target hover:-translate-y-1 transition-all duration-500">Home</Link>
        <button onClick={() => logOutFunc()} disabled={isPending} className="text-black font-semibold bg-red-600 p-2 px-15 rounded-lg cursor-target hover:-translate-y-1 transition-all duration-500">Log Out</button>
      </div>
    </div>
  );
}

export default Sidebar;
