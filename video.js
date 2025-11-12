// videos.js

const videos = [
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:42",
    label: "Mnet Plus",
    views: "18.4M views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:30",
    label: "Mnet Plus",
    views: "13K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "3:05",
    label: "M2",
    views: "27K views • 3 days ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "4:15",
    label: "M2",
    views: "—",
  },
  // add more as needed

    {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:42",
    label: "Mnet Plus",
    views: "24K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:30",
    label: "Mnet Plus",
    views: "13K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "3:05",
    label: "M2",
    views: "27K views • 3 days ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "4:15",
    label: "M2",
    views: "—",
  },
    {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:42",
    label: "Mnet Plus",
    views: "24K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:30",
    label: "Mnet Plus",
    views: "13K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "3:05",
    label: "M2",
    views: "27K views • 3 days ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "4:15",
    label: "M2",
    views: "—",
  },
    {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:42",
    label: "Mnet Plus",
    views: "24K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:30",
    label: "Mnet Plus",
    views: "13K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "3:05",
    label: "M2",
    views: "27K views • 3 days ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "4:15",
    label: "M2",
    views: "—",
  },
    {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:42",
    label: "Mnet Plus",
    views: "24K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "5:30",
    label: "Mnet Plus",
    views: "13K views • 1 day ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "3:05",
    label: "M2",
    views: "27K views • 3 days ago",
  },
  {
    img: "assets/images/idol/izzy.jpg",
    title: "[입덕직캠] IMPROVISED FLOW | IZZYLUS 직캠 4K | Linknet Plus Original",
    duration: "4:15",
    label: "M2",
    views: "—",
  }
];

const grid = document.getElementById("videoGrid");

// Generate the HTML for each video
videos.forEach((video) => {
  const article = document.createElement("article");
  article.className = "cursor-pointer group";

  article.innerHTML = `
    <div class="relative rounded-lg overflow-hidden">
      <img src="${video.img}" alt="${video.title}" class="w-full aspect-video object-cover object-center" />
      ${video.duration ? `<div class="absolute bottom-1 right-1 bg-black bg-opacity-80 text-xs px-1.5 rounded text-white font-semibold select-none">${video.duration}</div>` : ""}
    </div>
    <h3 class="text-sm text-white mt-2 font-semibold leading-tight group-hover:underline">${video.title}</h3>
    <p class="text-xs text-white/60 mt-1 select-none">${video.views || "&nbsp;"}</p>
    <button class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition text-white hover:bg-white/20 rounded-full p-1">
      <svg xmlns="http://www.w3.org/2000/svg" fill="white" viewBox="0 0 24 24" class="h-4 w-4">
        <circle cx="12" cy="5" r="2"/>
        <circle cx="12" cy="12" r="2"/>
        <circle cx="12" cy="19" r="2"/>
      </svg>
    </button>
  `;

  grid.appendChild(article);
});
