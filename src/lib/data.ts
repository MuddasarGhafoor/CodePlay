export interface MiniWeb {
  id: number;
  folder: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
}

const HTML_CSS = ["devicon-html5-plain", "devicon-css3-plain"];
const HTML_CSS_JS = ["devicon-html5-plain", "devicon-css3-plain", "devicon-javascript-plain"];

export const miniweb: MiniWeb[] = [
  {
    id: 1,
    folder: "01_Code_Joke",
    title: "Code Joke",
    description:
      "A playful joke card built for developers that reveals a fresh programming punchline on demand, wrapped in a clean centered layout with smooth reveal interaction.",
    image: "/thumbnail/01_Code_Joke.png",
    tech: HTML_CSS_JS
  },
  {
    id: 2,
    folder: "02_Digital_Clock",
    title: "Digital Clock",
    description:
      "A live digital clock that updates every second, displaying hours, minutes and seconds over a styled background for a simple real-time time-keeping widget.",
    image: "/thumbnail/02_Digital_Clock.png",
    tech: HTML_CSS_JS
  },
  {
    id: 3,
    folder: "03_Content_Card",
    title: "Content Card",
    description:
      "A neatly styled content card presenting a heading, body text and call-to-action, showing how spacing, shadows and typography combine into a polished UI component.",
    image: "/thumbnail/03_Content_Card.png",
    tech: HTML_CSS
  },
  {
    id: 4,
    folder: "04_3D_Rotation",
    title: "3D Rotation",
    description:
      "A pure CSS 3D rotation effect where an image spins in perspective space, demonstrating transform, perspective and keyframe animation without a single line of JavaScript.",
    image: "/thumbnail/04_3D_Rotation.png",
    tech: HTML_CSS
  },
  {
    id: 5,
    folder: "05_Navigation_hover",
    title: "Navigation Hover",
    description:
      "A navigation bar with animated hover states where links glide, underline and change colour on pointer entry, showing clean CSS transition-driven menu interaction.",
    image: "/thumbnail/05_Navigation_hover.png",
    tech: HTML_CSS
  },
  {
    id: 6,
    folder: "06_Transparent_Login_Form",
    title: "Transparent Login Form",
    description:
      "A glassmorphism login form floating over a background image, with frosted blur, translucent inputs and a modern sign-in layout built entirely in CSS.",
    image: "/thumbnail/06_Transparent_Login_Form.png",
    tech: HTML_CSS
  },
  {
    id: 7,
    folder: "07_Links_Navigation",
    title: "Links Navigation",
    description:
      "A styled navigation link set exploring underline, glow and slide effects on hover, useful as a reusable header menu for any small website layout.",
    image: "/thumbnail/07_Links_Navigation.png",
    tech: HTML_CSS
  },
  {
    id: 8,
    folder: "08_Menu_Cards",
    title: "Menu Cards",
    description:
      "A food-style menu built from image cards, each with a title, description and price, arranged in a responsive grid with hover elevation effects.",
    image: "/thumbnail/08_Menu_Cards.png",
    tech: HTML_CSS
  },
  {
    id: 9,
    folder: "09_Rating_Component",
    title: "Rating Component",
    description:
      "An interactive star rating widget where users pick a score and receive instant feedback, with SVG icons and a thank-you state after submission.",
    image: "/thumbnail/09_Rating_Component.png",
    tech: HTML_CSS_JS
  },
  {
    id: 10,
    folder: "10_Image_Uploader",
    title: "Image Uploader",
    description:
      "An image upload interface that lets users choose a file and instantly preview it in the browser, handling file input and object URL rendering.",
    image: "/thumbnail/10_Image_Uploader.png",
    tech: HTML_CSS_JS
  },
  {
    id: 11,
    folder: "11_Text_Image",
    title: "Text Image",
    description:
      "A typographic effect that clips a background image inside large display text, creating a striking image-filled headline using CSS background-clip techniques.",
    image: "/thumbnail/11_Text_Image.png",
    tech: HTML_CSS
  },
  {
    id: 12,
    folder: "12_Hamburger_Menu",
    title: "Hamburger Menu",
    description:
      "A responsive hamburger menu that toggles a slide-in navigation panel, animating the icon bars into a close button for a mobile-friendly navigation pattern.",
    image: "/thumbnail/12_Hamburger_Menu.png",
    tech: HTML_CSS_JS
  },
  {
    id: 13,
    folder: "13_Article_Preview_Card",
    title: "Article Preview Card",
    description:
      "An article preview card with thumbnail, author details and a share button that reveals social icons, recreating a common blog listing component.",
    image: "/thumbnail/13_Article_Preview_Card.png",
    tech: HTML_CSS_JS
  },
  {
    id: 14,
    folder: "14_Menu_Button_Extended",
    title: "Menu Button Extended",
    description:
      "A floating action button that fans out into multiple option icons when clicked, using rotation and staggered transitions for a smooth radial menu.",
    image: "/thumbnail/14_Menu_Button_Extended.png",
    tech: HTML_CSS_JS
  },
  {
    id: 15,
    folder: "15_Profile",
    title: "Profile Card",
    description:
      "A profile card showing an avatar, name, bio and social links, with hover interactions that bring the user details forward in a compact layout.",
    image: "/thumbnail/15_Profile.png",
    tech: HTML_CSS_JS
  },
  {
    id: 16,
    folder: "16_Button",
    title: "Toggle Button",
    description:
      "An animated ON and OFF toggle button styled with glow and sliding indicator, demonstrating how pure CSS can express switch state visually.",
    image: "/thumbnail/16_Button.png",
    tech: HTML_CSS
  },
  {
    id: 17,
    folder: "17_Teacher_Card",
    title: "Teacher Card",
    description:
      "A teacher profile card featuring a photo, subject and short introduction, designed as a reusable staff or team member display component.",
    image: "/thumbnail/17_Teacher_Card.png",
    tech: HTML_CSS
  },
  {
    id: 18,
    folder: "18_Cursor",
    title: "Custom Cursor",
    description:
      "A custom cursor that replaces the default pointer with a trailing animated shape following mouse movement across the page for a playful browsing feel.",
    image: "/thumbnail/18_Cursor.png",
    tech: HTML_CSS_JS
  },
  {
    id: 19,
    folder: "19_Product_Card",
    title: "Product Card",
    description:
      "An e-commerce product card with image, name, price and buy action, using hover effects to highlight the item in a shop-style grid.",
    image: "/thumbnail/19_Product_Card.png",
    tech: HTML_CSS
  },
  {
    id: 20,
    folder: "20_NFT_Card",
    title: "NFT Card",
    description:
      "An NFT preview card showing artwork, price in ETH, remaining time and creator, with an overlay effect revealed when hovering the image.",
    image: "/thumbnail/20_NFT_Card.png",
    tech: HTML_CSS
  },
  {
    id: 21,
    folder: "21_Color_Changer",
    title: "Random Color Changer",
    description:
      "A background colour randomiser that generates a new hex value on every click, updating the page background and displaying the current colour code.",
    image: "/thumbnail/21_Color_Changer.png",
    tech: HTML_CSS_JS
  },
  {
    id: 22,
    folder: "22_Lines",
    title: "Animated Rings",
    description:
      "A looping animation of concentric neon circles tilted in 3D space, pulsing in sequence to create a hypnotic tunnel effect from pure CSS.",
    image: "/thumbnail/22_Lines.png",
    tech: HTML_CSS
  },
  {
    id: 23,
    folder: "23_Copy_Paste",
    title: "Copy Paste Prank",
    description:
      "A lighthearted prank page that intercepts copy actions and swaps the clipboard content with a funny message, playing with the clipboard API.",
    image: "/thumbnail/23_Copy_Paste.png",
    tech: HTML_CSS_JS
  },
  {
    id: 24,
    folder: "24_ToDo_List",
    title: "To-Do List",
    description:
      "A task manager where users add, complete and delete items from a running list, keeping day-to-day work organised in a simple checklist interface.",
    image: "/thumbnail/24_ToDo_List.png",
    tech: HTML_CSS_JS
  },
  {
    id: 25,
    folder: "25_Calculator",
    title: "Calculator",
    description:
      "A working calculator handling addition, subtraction, multiplication and division through a keypad grid, with a display that tracks the current expression.",
    image: "/thumbnail/25_Calculator.png",
    tech: HTML_CSS_JS
  },
  {
    id: 26,
    folder: "26_Date",
    title: "Calendar Date",
    description:
      "A calendar tile that reads the system date and displays the day number, weekday, month and year in a clean card-style presentation.",
    image: "/thumbnail/26_Date.png",
    tech: HTML_CSS_JS
  },
  {
    id: 27,
    folder: "27_AI_Assistant",
    title: "AI Assistant",
    description:
      "A voice-driven virtual assistant named Vision that listens to spoken commands and responds aloud using the browser speech recognition and synthesis APIs.",
    image: "/thumbnail/27_AI_Assistant.png",
    tech: HTML_CSS_JS
  },
  {
    id: 28,
    folder: "28_Password_Generator",
    title: "Password Generator",
    description:
      "A password generator that builds strong random strings from selected character sets and length, with a one-click copy button for quick reuse.",
    image: "/thumbnail/28_Password_Generator.png",
    tech: HTML_CSS_JS
  },
  {
    id: 29,
    folder: "29_Stopwatch",
    title: "Stopwatch",
    description:
      "A stopwatch with start, stop and reset controls that counts minutes, seconds and milliseconds, useful for timing short activities in the browser.",
    image: "/thumbnail/29_Stopwatch.png",
    tech: HTML_CSS_JS
  },
  {
    id: 30,
    folder: "30_Accordion",
    title: "Accordion",
    description:
      "A collapsible FAQ accordion where clicking a question expands its answer and closes the others, built without JavaScript using CSS checkbox toggles.",
    image: "/thumbnail/30_Accordion.png",
    tech: HTML_CSS
  },
  {
    id: 31,
    folder: "31_Menu_Button",
    title: "Menu Button",
    description:
      "An animated menu button that morphs its bars into a cross and reveals navigation options, demonstrating state-driven icon animation on click.",
    image: "/thumbnail/31_Menu_Button.png",
    tech: HTML_CSS_JS
  },
  {
    id: 32,
    folder: "32_Password_Indicator",
    title: "Password Indicator",
    description:
      "A password field with a live strength meter and visibility toggle, colouring the indicator as the typed password grows weaker or stronger.",
    image: "/thumbnail/32_Password_Indicator.png",
    tech: HTML_CSS_JS
  },
  {
    id: 33,
    folder: "33_Quiz_App",
    title: "Quiz App",
    description:
      "A multiple-choice quiz that walks through questions, marks answers right or wrong instantly and shows a final score summary at the end.",
    image: "/thumbnail/33_Quiz_App.png",
    tech: HTML_CSS_JS
  },
  {
    id: 34,
    folder: "34_Tic_Tac_Toe",
    title: "Tic Tac Toe",
    description:
      "A two-player tic tac toe game on a three by three board, detecting wins and draws and offering a reset for a fresh round.",
    image: "/thumbnail/34_Tic_Tac_Toe.png",
    tech: HTML_CSS_JS
  },
  {
    id: 35,
    folder: "35_Decimal_To_Binary",
    title: "Decimal To Binary",
    description:
      "A number converter that turns any decimal input into its binary equivalent instantly, making base conversion easy to understand and verify.",
    image: "/thumbnail/35_Decimal_To_Binary.png",
    tech: HTML_CSS_JS
  },
  {
    id: 36,
    folder: "36_Weather_App",
    title: "Weather App",
    description:
      "A weather dashboard layout presenting temperature, conditions and location with supporting icons, focused on the visual design of a forecast interface.",
    image: "/thumbnail/36_Weather_App.png",
    tech: HTML_CSS
  },
  {
    id: 37,
    folder: "37_Emoji",
    title: "Random Emoji",
    description:
      "An emoji randomiser that swaps in a different face on every click, giving a quick and cheerful demonstration of random selection from an array.",
    image: "/thumbnail/37_Emoji.png",
    tech: HTML_CSS_JS
  },
  {
    id: 38,
    folder: "38_Pikachu",
    title: "Pikachu Animation",
    description:
      "An animated Pikachu drawn entirely with shapes and styling, blinking and moving through keyframes to bring the character to life in the browser.",
    image: "/thumbnail/38_Pikachu.png",
    tech: HTML_CSS_JS
  },
  {
    id: 39,
    folder: "39_Solar_System",
    title: "Solar System",
    description:
      "A miniature solar system where the earth orbits a glowing sun while the moon circles the earth, animated continuously with CSS keyframes.",
    image: "/thumbnail/39_Solar_System.png",
    tech: HTML_CSS
  },
  {
    id: 40,
    folder: "40_Age_Calculator",
    title: "Age Calculator",
    description:
      "An age calculator that takes a birth date and returns the exact years, months and days elapsed, handling date arithmetic in the browser.",
    image: "/thumbnail/40_Age_Calculator.png",
    tech: HTML_CSS_JS
  },
  {
    id: 41,
    folder: "41_Random_Password_Generator",
    title: "Random Password Generator",
    description:
      "A password tool that mixes letters, numbers and symbols into a random secure string, with adjustable length and instant regeneration on demand.",
    image: "/thumbnail/41_Random_Password_Generator.png",
    tech: HTML_CSS_JS
  },
  {
    id: 42,
    folder: "42_Note_App",
    title: "Note App",
    description:
      "A note-taking app for creating, editing and deleting notes, storing them in the browser so written thoughts survive a page refresh.",
    image: "/thumbnail/42_Note_App.png",
    tech: HTML_CSS_JS
  },
  {
    id: 43,
    folder: "43_Squares",
    title: "Squares Loader",
    description:
      "A loading animation of nested rotating squares blended together, spinning in opposite directions to create a colourful and endlessly looping preloader.",
    image: "/thumbnail/43_Squares.png",
    tech: HTML_CSS
  },
  {
    id: 44,
    folder: "44_Clock",
    title: "Analog Clock",
    description:
      "An analog clock with hour, minute and second hands rotating in real time around a styled dial, reflecting the current system time.",
    image: "/thumbnail/44_Clock.png",
    tech: HTML_CSS_JS
  },
  {
    id: 45,
    folder: "45_Text_To_Speech",
    title: "Text To Speech",
    description:
      "A text to speech converter that reads typed input aloud through the browser speech synthesis API, with voice selection and playback controls.",
    image: "/thumbnail/45_Text_To_Speech.png",
    tech: HTML_CSS_JS
  },
  {
    id: 46,
    folder: "46_Calculator",
    title: "Calculator UI",
    description:
      "A calculator interface focused on layout and styling, arranging the display and keypad into a clean grid with pressed and hover states.",
    image: "/thumbnail/46_Calculator.png",
    tech: HTML_CSS
  },
  {
    id: 47,
    folder: "47_Stopwatch",
    title: "Stopwatch Timer",
    description:
      "A minimal stopwatch tracking elapsed time with start, pause and reset actions, updating the display continuously through timer intervals.",
    image: "/thumbnail/47_Stopwatch.png",
    tech: HTML_CSS_JS
  },
  {
    id: 48,
    folder: "48_Popup",
    title: "Popup Modal",
    description:
      "A confirmation popup that appears after submitting a form, thanking the user and dismissing on acknowledgement with a smooth scale-in animation.",
    image: "/thumbnail/48_Popup.png",
    tech: HTML_CSS_JS
  },
  {
    id: 49,
    folder: "49_Image_gallery",
    title: "Image Gallery",
    description:
      "An image gallery arranging photos in a responsive grid and opening the selected one in a larger lightbox view for closer inspection.",
    image: "/thumbnail/49_Image_gallery.png",
    tech: HTML_CSS_JS
  },
  {
    id: 50,
    folder: "50_Money_Exchange",
    title: "Currency Converter",
    description:
      "An exchange rate calculator that converts an amount between two selected currencies, with a swap control to flip the conversion direction quickly.",
    image: "/thumbnail/50_Money_Exchange.png",
    tech: HTML_CSS_JS
  },
  {
    id: 51,
    folder: "51_Nav_Links",
    title: "Nav Links",
    description:
      "A navigation link bar with animated indicators that follow the active item, showing how motion can communicate the current page to visitors.",
    image: "/thumbnail/51_Nav_Links.png",
    tech: HTML_CSS_JS
  },
  {
    id: 52,
    folder: "52_Button_Hover",
    title: "Button Hover",
    description:
      "A collection of buttons with creative hover effects including fills, glows and sliding backgrounds, built purely with CSS transitions and pseudo elements.",
    image: "/thumbnail/52_Button_Hover.png",
    tech: HTML_CSS
  },
  {
    id: 53,
    folder: "53_Rotating_Images",
    title: "Rotating Images",
    description:
      "A rotating image carousel that cycles through photos in a circular arrangement, blending transform animation with scripted timing for continuous motion.",
    image: "/thumbnail/53_Rotating_Images.png",
    tech: HTML_CSS_JS
  },
  {
    id: 54,
    folder: "54_Bulb",
    title: "Light Bulb",
    description:
      "A light bulb switch that turns the room bright or dark on click, changing the bulb glow and page background to match the state.",
    image: "/thumbnail/54_Bulb.png",
    tech: HTML_CSS_JS
  },
  {
    id: 55,
    folder: "55_Jokes",
    title: "Jokes Generator",
    description:
      "A joke generator that pulls a new one-liner each time the button is pressed, presenting it on a simple and readable card.",
    image: "/thumbnail/55_Jokes.png",
    tech: HTML_CSS_JS
  },
  {
    id: 56,
    folder: "56_Shape_Clicker",
    title: "Shape Clicker Game",
    description:
      "A reflex game where shapes appear at random positions and players click them quickly to score points before the round timer runs out.",
    image: "/thumbnail/56_Shape_Clicker.png",
    tech: HTML_CSS_JS
  },
  {
    id: 57,
    folder: "57_Word_Counter",
    title: "Word Counter",
    description:
      "A live word and character counter that analyses typed text as it is entered, helping writers stay within a target length.",
    image: "/thumbnail/57_Word_Counter.png",
    tech: HTML_CSS_JS
  },
  {
    id: 58,
    folder: "58_Card",
    title: "Hanging Icon Cards",
    description:
      "Vertical cards with icons hanging above them, arranged side by side to present short blocks of content in a distinctive layout.",
    image: "/thumbnail/58_Card.png",
    tech: HTML_CSS
  },
  {
    id: 59,
    folder: "59_SQL_Tuple_Formatter",
    title: "SQL Tuple Formatter",
    description:
      "A developer utility that reshapes pasted values into properly formatted SQL tuples, with one-click copying of the result to the clipboard.",
    image: "/thumbnail/59_SQL_Tuple_Formatter.png",
    tech: HTML_CSS_JS
  },
  {
    id: 60,
    folder: "60_Battles",
    title: "CSS Battles",
    description:
      "A grid showcase of CSS battle recreations, rebuilding letters, shapes and Pacman-style scenes from minimal markup and creative styling alone.",
    image: "/thumbnail/60_Battles.png",
    tech: HTML_CSS
  },
];
