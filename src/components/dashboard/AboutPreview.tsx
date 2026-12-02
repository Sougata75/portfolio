import { useAboutPreview } from "@/hooks/dashboard/useAboutPreview";

function AboutPreview() {
  const { data: description, isLoading } = useAboutPreview();

  const en = description?.en.split("/n");
  const jp = description?.jp.split("/n");
  const hi = description?.hi.split("/n");
  const bn = description?.bn.split("/n");

  return (
    <div className="w-full h-full flex flex-wrap gap-5 md:px-10 pb-25 md:pb-0 overflow-y-auto noBar">
      {isLoading ? (
        <>
          <div className="w-full h-60 bg-gray-100 rounded-2xl"></div>
          <div className="w-full h-60 bg-gray-100 rounded-2xl"></div>
          <div className="w-full h-60 bg-gray-100 rounded-2xl"></div>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-2.5">
            <h5 className="text-black tracking-wider">English</h5>
            {en?.map((item) => (
              <p key={item} className="text-sm text-gray-500">
                {item}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <h5 className="text-black tracking-wider">Japanese</h5>
            {jp?.map((item) => (
              <p key={item} className="text-sm text-gray-500">
                {item}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <h5 className="text-black tracking-wider">Hindi</h5>
            {hi?.map((item) => (
              <p key={item} className="text-sm text-gray-500">
                {item}
              </p>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <h5 className="text-black tracking-wider">Bengali</h5>
            {bn?.map((item) => (
              <p key={item} className="text-sm text-gray-500">
                {item}
              </p>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default AboutPreview;
