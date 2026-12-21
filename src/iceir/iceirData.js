export const ICEIR_BASE_URL = "https://www.iul.ac.in/ICEIR";

export const ICEIR_HEADER = {
  emails: "deanrnd@iul.ac.in, diriirc@iul.ac.in",
  emailIcon: `${ICEIR_BASE_URL}/Image/email.png`,
  logo: "https://www.iul.ac.in/img/IntegralUniversityLogo.png",
  socials: [
    { name: "facebook", icon: "fa-facebook-f", href: "#" },
    { name: "twitter", icon: "fa-twitter", href: "#" },
    { name: "linkedin", icon: "fa-linkedin", href: "#" },
    { name: "instagram", icon: "fa-instagram", href: "#" },
  ],
  navItems: [
    { label: "Home", href: "/iceir", active: true },
    {
      label: "About",
      href: "/iceir/about",
      subMenu: [
        { label: "About ICEIR", href: "/iceir/about-iceir" },
        { label: "Laboratory Facilities", href: "/iceir/laboratory-facilities" },
        { label: "Message from Vice chancellor", href: "/iceir/vc-message" },
      ],
    },
    {
      label: "Research Compendium",
      href: null,
      subMenu: [
        {
          label: "Research Compendium 2023-24",
          href: `${ICEIR_BASE_URL}/ResearchImage/Research_Compendium_2023_24.pdf`,
          external: true,
          target: "_blank",
        },
      ],
    },
    {
      label: "Central Instrument Facility",
      href: "/iceir/cif",
      subMenu: [
        { label: "IRL-CAR", href: "/iceir/irl-car" },
        { label: "Service Charges", href: "/iceir/irl-car-service-charges" },
        { label: "IRL-BAR", href: "/iceir/irl-bar" },
        { label: "Service Charges", href: "/iceir/irl-bar-service-charges" },
      ],
    },
    { label: "Working Structure", href: "/iceir/working-structure" },
    { label: "R & D Cell", href: "/iceir/r-and-d-cell" },
    { label: "Requisition Forms & Reports", href: "/iceir/downloads" },
    { label: "Contact Us", href: "/iceir/contact-us" },
  ],
};

export const ICEIR_SLIDES = Array.from({ length: 19 }, (_, i) => ({
  id: i + 2,
  image: `/iceir/slides/slide-${i + 2}.png`,
  title: "Research at a Glance",
  subtitle: "INTEGRAL CENTRE OF EXCELLENCE FOR INTERDISCIPLINARY RESEARCH",
}));

export const ICEIR_ABOUT = {
  sectionLabel: "About",
  heading: "INTEGRAL CENTRE OF EXCELLENCE FOR INTERDISCIPLINARY RESEARCH",
  description:
    'Integral University is a premier, NAAC grade A+ accredited University located in the Northeastern part (N 26° 57\' 30.4344", E 80° 59\' 53.1924") of the UP-State capital city Lucknow. Initially established as a modest school, it swiftly evolved into the Integral Institute of Technology (IIT) in 1998. It later achieved the remarkable distinction of becoming the first UP State-Private Minority University incorporated under Integral University Act No. 9, approved by the UP State legislative assembly in 2004, and is governed through the UP State Private Universities Act no. 12 of 2019. The University is spread over a 125-acre lush green campus and is duly approved by the University Grants Commission (UGC) under sections 2(f) and 12B of the UGC Act, 1956, and is recognized by the Scientific & Industrial Research Organization (SIRO), Department of Scientific & Industrial Research,',
  readMoreHref: "/ICEIR/About.aspx",
  image: "/iceir/integral-times-about.jpg",
};

export const ICEIR_FOOTER = {
  aboutText:
    'Integral University is a premier, NAAC grade A+ accredited University located in the Northeastern part (N 26° 57\' 30.4344", E 80° 59\' 53.1924") of the UP-State capital city Lucknow. Initially established as a modest school, it swiftly evolved into the Integral Institute of Technology (IIT) in 1998. It later achieved the remarkable distinction of becoming the first UP State-Private Minority University incorporated under Integral University Act No. 9, approved by the UP State legislative assembly in 2004, and is governed through the UP State Private Universities Act no. 12 of 2019.',
  links: [
    { label: "Home", href: "/iceir" },
    { label: "ABOUT ICEIR", href: "/iceir/about-iceir" },
    { label: "CIF", href: "/iceir/cif" },
    { label: "IRL-CAR", href: "/iceir/irl-car" },
    { label: "IRL-BAR", href: "/iceir/irl-bar" },
    { label: "Contact Us", href: "/iceir/contact-us" },
  ],
  address: "Integral University, Dasauli, Bas-ha Kursi Road, Lucknow – 226026",
  email: "deanrnd@iul.ac.in",
  copyrightPrefix: "Copyright © 2024 All rights reserved | Designed & Developed By . ",
  copyrightHighlight: "Integral University",
  copyrightHref: "https://www.iul.ac.in/",
};
