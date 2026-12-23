// Import certificate images
import imgHtmlCssJs from "../assets/certificates/images/HTML,CSS,JS.png";
import imgJs from "../assets/certificates/images/JS.png";
import imgMySql from "../assets/certificates/images/MySql.png";
import imgReact from "../assets/certificates/images/React.js.png";
import imgSql from "../assets/certificates/images/SQL.png";
import imgUiux from "../assets/certificates/images/UIUX-Figma.png";
import imgObjectDetection from "../assets/certificates/images/ObjectDetection.png";

// Import GUVI certificates
import guvi1 from "../assets/certificates/guvi/GuviCertification - 0XvxL58Neocbw0ju.png";
import guvi2 from "../assets/certificates/guvi/GuviCertification - 7FYM9OILVPBhvJgg.png";
import guvi3 from "../assets/certificates/guvi/GuviCertification - EkVrBIV9lkYieIGm.png";
import guvi4 from "../assets/certificates/guvi/GuviCertification - GfHtQMzcsCzeGWeo.png";
import guvi5 from "../assets/certificates/guvi/GuviCertification - hKZexTm00Cp1lOEz.png";
import guvi6 from "../assets/certificates/guvi/GuviCertification - lF0QwVESTgUtoS4O.png";
import guvi7 from "../assets/certificates/guvi/GuviCertification - tdj3rFWDMLwDVMWa.png";

// Import certificate PDFs
import pdfHtmlCssJs from "../assets/certificates/Coursera(HTML,CSS,JS).pdf";
import pdfMySql from "../assets/certificates/MySql for beginers.pdf";
import pdfObjectDetection from "../assets/certificates/Obeject Dection web application.pdf";
import pdfSql from "../assets/certificates/SQL certificate.pdf";
import pdfJs from "../assets/certificates/js Practicals crash course.pdf";
import pdfUiux from "../assets/certificates/ui&ux with figma.pdf";

export const certificates = [
  { title: "HTML , CSS , TAILWIND CSS", image: guvi5, provider: "GUVI" },
  { title: "JS BASICS", image: guvi1, provider: "GUVI" },
  { title: "DATABASE FOR FULL STACK", image: guvi2, provider: "GUVI" },
  { title: "REACT.js", image: guvi3, provider: "GUVI" },
  { title: "NODE.js", image: guvi4, provider: "GUVI" },
  { title: "advance js", image: guvi6, provider: "GUVI" },
  { title: "IIT-M FULL STACK DEVELOPMENT WITH AI TOOLS", image: guvi7, provider: "IIT Madras" },
  { title: "Object Detection App", image: imgObjectDetection, file: pdfObjectDetection, provider: "Udemy" },
  { title: "HTML, CSS & JS", image: imgHtmlCssJs, file: pdfHtmlCssJs, provider: "Coursera" },
  { title: "JavaScript Practical", image: imgJs, file: pdfJs, provider: "Crash Course" },
  { title: "React.js Mastery", image: imgReact, provider: "Udemy" },
  { title: "MySQL for Beginners", image: imgMySql, file: pdfMySql, provider: "Udemy" },
  { title: "SQL Certification", image: imgSql, file: pdfSql, provider: "HackerRank" },
  { title: "UI/UX Design with Figma", image: imgUiux, file: pdfUiux, provider: "Figma" },
];
