/* brand logos for the tech stack, from Simple Icons (https://simpleicons.org).
   only the icons imported here end up in the site.

   to give a new technology its logo: find it on simpleicons.org, import it
   below as si<Name>, and add a row with the names it's written as in the
   projects' techStack lists. a name with no row shows a generic code icon */
import {
  siAndroid, siAngular, siAnaconda, siApollographql, siAppwrite, siAuth0, siBabel, siBootstrap,
  siChakraui, siChartdotjs, siClerk, siCplusplus, siCss, siCypress, siDart, siDatefns, siDjango, siDocker,
  siDotnet, siElectron, siEslint, siExpo, siExpress, siFastapi, siFigma, siFirebase, siFlask,
  siFlutter, siFontawesome, siFramer, siGit, siGithub, siGo, siGooglecloud, siGooglecolab, siGraphql, siGsap,
  siHtml5, siHuggingface, siIonic, siJavascript, siJest, siJquery, siJson, siJupyter, siKaggle, siKeras, siKotlin,
  siKubernetes, siLangchain, siLaravel, siLinux, siLucide, siMarkdown, siMongodb, siMui, siMysql, siNeon, siNestjs, siNetlify,
  siNextdotjs, siNginx, siNodedotjs, siNpm, siNumpy, siOpencv, siPandas, siPhp, siPlotly, siPnpm,
  siPostgresql, siPostman, siPrettier, siPrisma, siPython, siPytorch, siRadixui, siReact,
  siReactquery, siReactrouter, siRedis, siRedux, siRust, siSass, siScikitlearn, siShadcnui,
  siShopify, siSimpleicons, siSocketdotio, siSqlite, siStorybook, siStreamlit, siStripe, siStyledcomponents,
  siSupabase, siSvelte, siSvg, siSwift, siTailwindcss, siTensorflow, siThreedotjs, siTrpc, siTypescript,
  siUbuntu, siVercel, siVite, siVitest, siVuedotjs, siWebgl, siWebpack, siWordpress, siYarn, siZod,
  type SimpleIcon,
} from "simple-icons"

const rows: [string[], SimpleIcon][] = [
  /* languages */
  [["HTML", "HTML5"], siHtml5],
  [["CSS", "CSS3"], siCss],
  [["JavaScript", "JS"], siJavascript],
  [["TypeScript", "TS"], siTypescript],
  [["Python"], siPython],
  [["PHP"], siPhp],
  [["C++", "CPP"], siCplusplus],
  [["Go", "Golang"], siGo],
  [["Rust"], siRust],
  [["Kotlin"], siKotlin],
  [["Swift"], siSwift],
  [["Dart"], siDart],
  [["Sass", "SCSS"], siSass],
  [[".NET", "Dotnet"], siDotnet],

  /* frontend */
  [["React", "React.js", "React Native"], siReact],
  [["Next.js", "Next"], siNextdotjs],
  [["Vue", "Vue.js"], siVuedotjs],
  [["Angular"], siAngular],
  [["Svelte", "SvelteKit"], siSvelte],
  [["Tailwind CSS", "Tailwind"], siTailwindcss],
  [["Bootstrap"], siBootstrap],
  [["jQuery"], siJquery],
  [["Redux", "Redux Toolkit"], siRedux],
  [["React Router"], siReactrouter],
  [["React Query", "TanStack Query"], siReactquery],
  [["Material UI", "MUI"], siMui],
  [["shadcn/ui", "shadcn"], siShadcnui],
  [["Radix UI", "Radix"], siRadixui],
  [["Chakra UI"], siChakraui],
  [["styled-components", "Styled Components"], siStyledcomponents],
  [["Framer Motion", "Motion", "Framer"], siFramer],
  [["GSAP"], siGsap],
  [["Three.js"], siThreedotjs],
  [["WebGL"], siWebgl],
  [["Chart.js"], siChartdotjs],
  [["Zod"], siZod],
  [["Vite"], siVite],
  [["Webpack"], siWebpack],
  [["Babel"], siBabel],
  [["Electron"], siElectron],

  /* mobile */
  [["Flutter"], siFlutter],
  [["Expo"], siExpo],
  [["Android"], siAndroid],

  /* backend and data */
  [["Node.js", "Node", "NodeJS"], siNodedotjs],
  [["Express", "Express.js"], siExpress],
  [["NestJS"], siNestjs],
  [["Django"], siDjango],
  [["Flask"], siFlask],
  [["FastAPI"], siFastapi],
  [["Laravel"], siLaravel],
  [["GraphQL"], siGraphql],
  [["Apollo", "Apollo GraphQL"], siApollographql],
  [["tRPC"], siTrpc],
  [["Socket.io", "Socket.IO"], siSocketdotio],
  [["Prisma"], siPrisma],
  [["MongoDB"], siMongodb],
  [["PostgreSQL", "Postgres"], siPostgresql],
  [["Neon"], siNeon],
  [["MySQL"], siMysql],
  [["SQLite"], siSqlite],
  [["Redis"], siRedis],
  [["Firebase"], siFirebase],
  [["Supabase"], siSupabase],
  [["Appwrite"], siAppwrite],
  [["Stripe"], siStripe],
  [["Auth0"], siAuth0],
  [["Clerk"], siClerk],

  /* machine learning */
  [["TensorFlow"], siTensorflow],
  [["PyTorch"], siPytorch],
  [["Keras"], siKeras],
  [["scikit-learn", "sklearn"], siScikitlearn],
  [["Pandas"], siPandas],
  [["NumPy"], siNumpy],
  [["OpenCV"], siOpencv],
  [["Jupyter", "Jupyter Notebook"], siJupyter],
  [["Google Colab", "Colab"], siGooglecolab],
  [["Kaggle"], siKaggle],
  [["Hugging Face"], siHuggingface],
  [["LangChain"], siLangchain],
  [["Streamlit"], siStreamlit],
  [["Plotly"], siPlotly],
  [["Anaconda"], siAnaconda],

  /* tools and hosting */
  [["Git"], siGit],
  [["GitHub", "GitHub Pages"], siGithub],
  [["Docker"], siDocker],
  [["Kubernetes"], siKubernetes],
  [["Google Cloud", "GCP"], siGooglecloud],
  [["Vercel"], siVercel],
  [["Netlify"], siNetlify],
  [["Nginx"], siNginx],
  [["Linux"], siLinux],
  [["Ubuntu"], siUbuntu],
  [["Jest"], siJest],
  [["Vitest"], siVitest],
  [["Cypress"], siCypress],
  [["Storybook"], siStorybook],
  [["ESLint"], siEslint],
  [["Prettier"], siPrettier],
  [["Postman"], siPostman],
  [["npm"], siNpm],
  [["pnpm"], siPnpm],
  [["Yarn"], siYarn],
  [["Figma"], siFigma],
  [["Font Awesome"], siFontawesome],
  [["Simple Icons"], siSimpleicons],
  [["Markdown"], siMarkdown],
  [["JSON"], siJson],
  [["Ionicons", "Ionic"], siIonic],
  [["Lucide", "Lucide React"], siLucide],
  [["SVG"], siSvg],
  [["date-fns"], siDatefns],
  [["WordPress"], siWordpress],
  [["Shopify"], siShopify],
]

/* "Next.js", "NextJS" and "next js" all find the same row */
const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9+#]/g, "")

const byName = new Map(rows.flatMap(([names, icon]) => names.map((name) => [key(name), icon] as const)))

export interface TechIcon {
  path: string
  /* the brand colour, as #rrggbb */
  color: string
  /* "dark" logos fade into the dark theme, "light" ones into the light theme,
     so those get a lighter or darker shade of their colour there */
  tone: "dark" | "light" | "mid"
}

/* WCAG relative luminance of a #rrggbb colour */
const luminance = (hex: string) => {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.04045) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export const getTechIcon = (name: string): TechIcon | null => {
  const icon = byName.get(key(name))
  if (!icon) return null

  const light = luminance(icon.hex)
  /* under 3:1 contrast against the dark page, or against white cards */
  const tone = light < 0.113 ? "dark" : light > 0.3 ? "light" : "mid"
  return { path: icon.path, color: `#${icon.hex}`, tone }
}
