import { Project } from "..";

export const fdtms: Project = {
  id: "fdtms",
  slug: "fdtms",
  title: "FDTMS",

  shortDescription:
    "A flood relief platform where victims request aid, providers supply it, and every delivery is tracked until the victim confirms it.",

  heroImage: "/projects/fdtms/portal-picker.webp",

  techStack: [
    "Next.js",
    "React",
    "JavaScript",
    "PostgreSQL",
    "Neon",
    "CSS",
    "jsPDF",
    "Vercel",
  ],

  date: "2026-01-31",
  category: "Web App",
  role: "Full-stack (team)",
  status: "completed",

  liveUrl: "https://fdtms.vercel.app/",
  githubUrl: "https://github.com/MuddasarGhafoor/FDTMS",

  overview: [
    {
      type: "paragraph",
      content: [
        { type: "bold", value: "FDTMS" },
        { type: "text", value: " (Flood Donation Tracking Management System) is a web platform that coordinates flood relief between the people who need aid and the organisations that supply it." },
      ],
    },
    {
      type: "paragraph",
      content: [{ type: "text", value: "Victims submit requests, staff match each one to a provider with the stock to fill it, and the request closes only when the victim confirms the aid arrived. Admins approve accounts and export reports on all of it." }],
    },
  ],

  metrics: [
    { label: "Portals", value: "4" },
    { label: "Reports", value: "15" },
    { label: "Database tables", value: "12" },
    { label: "Pages", value: "44" },
  ],

  problem: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "When floods hit, the hard part is often not finding aid but coordinating it. Help can reach one family twice and miss another, with no record of where it went." }],
    },
    {
      type: "list",
      items: [
        [{ type: "bold", value: "No shared list" }, { type: "text", value: " of who needs what, and how urgently." }],
        [{ type: "bold", value: "Hidden stock" }, { type: "text", value: ", because each organisation only knows its own supplies." }],
        [{ type: "bold", value: "No proof of delivery" }, { type: "text", value: " once aid leaves the warehouse." }],
      ],
    },
  ],

  solution: [
    {
      type: "paragraph",
      content: [{ type: "text", value: "Every request has one status and one person responsible for the next step." }],
    },
    {
      type: "list",
      ordered: true,
      items: [
        [{ type: "bold", value: "Request" }, { type: "text", value: ": a victim lists the items they need and how urgent they are." }],
        [{ type: "bold", value: "Match" }, { type: "text", value: ": staff choose an approved provider with enough stock, which is then reserved." }],
        [{ type: "bold", value: "Deliver" }, { type: "text", value: ": the provider marks the delivery as done, or cancels and the stock returns." }],
        [{ type: "bold", value: "Confirm" }, { type: "text", value: ": the request closes only when the victim confirms the aid arrived." }],
      ],
    },
    {
      type: "callout",
      variant: "info",
      content: [{ type: "text", value: "The live demo is view-only: sign in to any portal and look around." }],
    },
  ],

  features: [
    { icon: "fa-solid fa-users-gear", title: "Role-based portals", description: "Victims, providers, staff and admins each get their own portal and see only their part." },
    { icon: "fa-solid fa-handshake-angle", title: "Provider matching", description: "Staff see only approved providers with enough stock for every requested item." },
    { icon: "fa-solid fa-boxes-stacked", title: "Automatic stock", description: "Assigning a request reserves the stock, and cancelling puts it back." },
    { icon: "fa-solid fa-truck-ramp-box", title: "Delivery confirmation", description: "The provider marks a delivery done, then the victim confirms it arrived." },
    { icon: "fa-solid fa-file-export", title: "Reports and exports", description: "15 admin reports, each downloadable as CSV or PDF." },
    { icon: "fa-solid fa-user-check", title: "Account approval", description: "New victims and providers can't request or supply aid until an admin approves them." },
    { icon: "fa-solid fa-right-to-bracket", title: "One-click demo login", description: "Pick a sample account and explore any portal without signing up." },
    { icon: "fa-solid fa-mobile-screen", title: "Responsive design", description: "Works on phones, tablets and desktops." },
  ],

  gallery: [
    { src: "/projects/fdtms/home.webp", caption: "Home page" },
    { src: "/projects/fdtms/portal-picker.webp", caption: "Portal picker" },
    { src: "/projects/fdtms/request-aid.webp", caption: "Requesting aid" },
    { src: "/projects/fdtms/pending-requests.webp", caption: "Pending requests" },
    { src: "/projects/fdtms/assign-provider.webp", caption: "Assigning a provider" },
    { src: "/projects/fdtms/deliveries.webp", caption: "Provider deliveries" },
    { src: "/projects/fdtms/track-request.webp", caption: "Tracking a request" },
    { src: "/projects/fdtms/provider-stock.webp", caption: "Provider stock" },
    { src: "/projects/fdtms/admin-dashboard.webp", caption: "Admin dashboard" },
    { src: "/projects/fdtms/inventory.webp", caption: "Inventory overview" },
    { src: "/projects/fdtms/reports.webp", caption: "Reports" },
    { src: "/projects/fdtms/report-export.webp", caption: "Report with CSV and PDF export" },
  ],

  sections: [],
};
