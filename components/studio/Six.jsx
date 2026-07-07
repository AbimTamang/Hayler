"use client";

import HoverImage from "@/components/hoverimagetrail/HoverImage";

const awards = [
  {
    text: "Awwwards",
    category: "Developer Award, Site of the Day",
    count: "x06 Awards",
    img: "/hover/award01.jpg",
  },
  {
    text: "CSS Design Awards",
    category: "Website of the Day, Special Kudos",
    count: "x04 Awards",
    img: "/hover/award02.jpg",
  },
  {
    text: "Behance",
    category: "Featured UX/UI and XD Design",
    count: "x05 Awards",
    img: "/hover/award03.jpg",
  },
  {
    text: "CSS Light",
    category: "Featured Website, Featured Design",
    count: "x02 Awards",
    img: "/hover/award01.jpg",
  },
  {
    text: "FWA Awards",
    category: "FWA of the day, FWA of the month",
    count: "x04 Awards",
    img: "/hover/award03.jpg",
  },
  {
    text: "One Page Love",
    category: "Site of the Day",
    count: "x03 Awards",
    img: "/hover/award03.jpg",
  },
  {
    text: "SiteInspire",
    category: "Featured Website",
    count: "x02 Awards",
    img: "/hover/award01.jpg",
  },
  {
    text: "CSS Winner",
    category: "Site of the Day, Special Mention",
    count: "x09 Awards",
    img: "/hover/award02.jpg",
  },
];

export default function Awards() {
  return (
    <div className="w-full px-8 py-8 font-[My-font2] text-sm h-[70vh]">
      <HoverImage
        items={awards}
        fixedX={80}
        itemClassName="flex justify-between items-center py-2 border-b border-gray-300 text-black hover:bg-black hover:text-white transition-colors duration-200 px-4"
        imageWidth={160}
        imageHeight={224}
        renderItem={(item) => (
          <>
            <p className="w-1/3 text-left">{item.text}</p>
            <p className="w-1/3 text-center">{item.category}</p>
            <p className="w-1/3 text-right">{item.count}</p>
          </>
        )}
      />
    </div>
  );
}
