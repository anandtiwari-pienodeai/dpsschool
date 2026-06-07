// ─── School Information ──────────────────────────────────────────────────────
export const schoolInfo = {
  name: "Dwivedi Paradise English High School",
  shortName: "DPEHS",
  tagline: "Nurturing Excellence, Building Futures",
  established: 2010,
  affiliation: "CBSE",
  collaboration: "General Council of Delhi",
  type: "Co-educational",
  classes: "1–10",
  location: {
    address: "Mungra Badshahpur",
    city: "Jaunpur",
    state: "Uttar Pradesh",
    full: "Mungra Badshahpur, Jaunpur, Uttar Pradesh",
  },
  contact: {
    // TODO: Replace with real phone numbers
    phone: ["+91 99999 00000", "+91 98765 43210"],
    // TODO: Replace with real email address
    email: "info@dpehs.edu.in",
    // TODO: Replace with real Google Maps embed URL
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3605.0!2d82.7!3d25.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sMungra+Badshahpur%2C+Jaunpur!5e0!3m2!1sen!2sin!4v1000000000000",
  },
  social: {
    // TODO: Replace with real social media links
    facebook: "#",
    twitter: "#",
    instagram: "#",
    youtube: "#",
  },
};

// ─── Navigation Links ────────────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Facilities", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

// ─── Why Choose Us ───────────────────────────────────────────────────────────
export const whyChooseUs = [
  {
    icon: "Award",
    title: "CBSE Affiliated",
    description:
      "Recognized by the Central Board of Secondary Education, ensuring nationally accepted qualifications for every student.",
  },
  {
    icon: "Users",
    title: "Experienced Faculty",
    description:
      "Our dedicated team of qualified educators brings passion and expertise to every classroom, inspiring young minds.",
  },
  {
    icon: "BookOpen",
    title: "Holistic Curriculum",
    description:
      "Beyond academics, we nurture creativity, sportsmanship, and leadership through diverse co-curricular programs.",
  },
  {
    icon: "Shield",
    title: "Safe Environment",
    description:
      "A secure, nurturing campus where every child feels valued, respected, and motivated to reach their full potential.",
  },
];

// ─── Academics ───────────────────────────────────────────────────────────────
export const classesList = [
  { grade: "Class 1–2", level: "Primary", description: "Foundational literacy, numeracy & value education" },
  { grade: "Class 3–5", level: "Primary", description: "Core subjects with activity-based learning" },
  { grade: "Class 6–8", level: "Middle", description: "Expanded curriculum with lab-based science" },
  { grade: "Class 9–10", level: "Secondary", description: "Board preparation with elective subjects" },
];

export const subjectsList = [
  "English", "Hindi", "Mathematics", "Science", "Social Science",
  "Sanskrit", "Computer Science", "Physical Education", "Art & Craft", "Moral Science",
];

// ─── Facilities ───────────────────────────────────────────────────────────────
export const facilities = [
  {
    icon: "BookMarked",
    title: "Library",
    description: "A well-stocked library with thousands of books, periodicals, and digital resources for all classes.",
  },
  {
    icon: "FlaskConical",
    title: "Science Labs",
    description: "Fully equipped Physics, Chemistry & Biology laboratories for hands-on experimental learning.",
  },
  {
    icon: "Monitor",
    title: "Computer Lab",
    description: "Modern computer lab with internet connectivity, teaching coding and digital literacy from an early age.",
  },
  {
    icon: "Trophy",
    title: "Sports Facilities",
    description: "Spacious playground with cricket, football, volleyball, and athletics tracks to foster sportsmanship.",
  },
  {
    icon: "Tv2",
    title: "Smart Classrooms",
    description: "Technology-integrated classrooms with projectors and interactive boards for engaging lessons.",
  },
  {
    icon: "Bus",
    title: "Transport",
    description: "Safe and reliable school transport covering major routes across Jaunpur for student convenience.",
  },
];

// ─── Gallery Images ──────────────────────────────────────────────────────────
// TODO: Replace src paths with real photos. Place images in /public/gallery/
export const galleryImages = [
  { src: "/gallery/campus-1.jpg", alt: "School Campus" },
  { src: "/gallery/classroom-1.jpg", alt: "Classroom" },
  { src: "/gallery/library-1.jpg", alt: "Library" },
  { src: "/gallery/sports-1.jpg", alt: "Sports Day" },
  { src: "/gallery/lab-1.jpg", alt: "Science Lab" },
  { src: "/gallery/event-1.jpg", alt: "Annual Function" },
  { src: "/gallery/computer-lab.jpg", alt: "Computer Lab" },
  { src: "/gallery/assembly.jpg", alt: "Morning Assembly" },
  { src: "/gallery/awards.jpg", alt: "Award Ceremony" },
];

// ─── Admission Process Steps ─────────────────────────────────────────────────
export const admissionSteps = [
  {
    step: "01",
    title: "Inquiry & Registration",
    description: "Fill out the online inquiry form or visit the school office to collect the admission form.",
  },
  {
    step: "02",
    title: "Document Submission",
    description: "Submit required documents: birth certificate, previous marksheets, transfer certificate, and passport photos.",
  },
  {
    step: "03",
    title: "Interaction / Assessment",
    description: "A brief interaction with the student and parents to understand the child's background and learning needs.",
  },
  {
    step: "04",
    title: "Confirmation & Enrollment",
    description: "Upon selection, pay the admission fee and complete the enrollment formalities to secure your seat.",
  },
];

// ─── Stats for About page ────────────────────────────────────────────────────
export const schoolStats = [
  { value: "15+", label: "Years of Excellence" },
  { value: "1000+", label: "Students Enrolled" },
  { value: "50+", label: "Qualified Teachers" },
  { value: "100%", label: "Board Pass Rate" },
];
