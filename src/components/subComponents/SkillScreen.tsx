"use client";

import { skillRoutes } from '@/services/json/routes';
import { useCommon } from '@/store/useCommon';
import Languages from './skillOps/Languages';
import Frontend from './skillOps/Frontend';
import Backend from './skillOps/Backend';
import Devops from './skillOps/Devops';

function SkillScreen() {

    const {skillRoute, skillRouteChanger} = useCommon();

  return (
    <div className='w-full h-full bg-white flex flex-col justify-between bg-center bg-cover' style={{backgroundImage: `url("https://images.squarespace-cdn.com/content/v1/5e949a92e17d55230cd1d44f/1781381520021-BC5MGF1F49RC64LBKVSW/GoldenGate_3x2.png/?format=2500w")`}}>
        {/* top */}
        <div className='w-full flex justify-center'>
            <div className='w-20 h-3.5 bg-black rounded-b-md flex items-center justify-center'>
                <span className='w-2 h-2 rounded-full bg-white/20'></span>
            </div>
        </div>

        {/* middle */}
        <div className='w-full h-full flex justify-center items-center'>
            {skillRoute === "languages" && (
                <Languages/>
            )}
            {skillRoute === "frontend" && (
                <Frontend/>
            )}
            {skillRoute === "backend" && (
                <Backend/>
            )}
            {skillRoute === "devops" && (
                <Devops/>
            )}
        </div>

        {/* bottom */}
            <div className='w-full flex pb-2 justify-center'>
                <div className='flex justify-around gap-3.5 px-1 py-1 items-center bg-black/20 backdrop-blur-md rounded-md'>
                {skillRoutes.map((item) => {
                    
                    const Icon = item.icon

                    return(
                    <button key={item.option} onClick={() => skillRouteChanger(item.option)} className={`${item.option === skillRoute? "animate-bounce shadow-md shadow-black":"shadow-md shadow-black/20"} text-white font-semibold p-2 rounded-sm cursor-target`} style={{backgroundColor: `${item.bg}`}}>
                        {Icon && <Icon size={12} color='white'/>}
                    </button>
                )})}
                </div>
            </div>

    </div>
  )
}

export default SkillScreen