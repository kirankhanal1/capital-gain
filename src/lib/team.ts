export type TeamCategory = "Leadership" | "Proposed" | "Management";

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  category: TeamCategory;
  photo: string;
  location?: string;
  expertise?: string[];
  socials?: Partial<{
    linkedin: string;
    twitter: string;
    facebook: string;
    instagram: string;
  }>;
  bio?: string;
  background?: {
    summary?: string;
    experience?: {
      company: string;
      title: string;
      period: string;
      bullets?: string[];
    }[];
    education?: { school: string; degree: string; period?: string }[];
  };
};
import viswa from "@/assets/viswa-nath-sharma.jpg";
import ashok from "@/assets/ashok-pokhrel.jpg";
import bhupendra from "@/assets/bhupindra-khattri.jpg";
export const TEAM: TeamMember[] = [
  {
    slug: "viswa-nath-sharma",
    name: "Viswa Nath Sharma",
    role: "Chairman",
    category: "Leadership",
    photo: viswa,
    location: "Kathmandu, Nepal",
    socials: { facebook: "https://www.facebook.com/vn.sharma.9", twitter:"#", linkedin:"#" },
    bio: "He provides strategic direction and leadership that shape the company's long-term vision and growth initiatives.",
    background: {
      summary:
        "Mr. Viswa Nath Sharma is a seasoned business leader with over 44 years of experience in the manufacturing sector, having played a pivotal role in driving growth and innovation across diverse industries and global markets. Currently serving as the Director and Chairperson of Capital Gain Investment Company Pvt. Ltd., he provides strategic direction and leadership that shape the company's long-term vision and growth initiatives. Throughout his distinguished career, Mr. Sharma has held several prominent positions, including Managing Director of Combined Pharmaceuticals in Nigeria, Director of Everest Watch, and Marketing Head of Viking Group in Hong Kong. He is also the Founding Director and Chairman of Electric Vehicle Industries, where he has championed sustainable mobility solutions.",
      experience: [
        {
          company: "Capital Gain Investment Company Pvt. Ltd.",
          title: "Chairman",
          period: "2024 — Present",
          bullets: [
            "Provided strategic direction.",
            "Built leadership bench and processes.",
          ],
        },
        {
          company: "Combined Pharmaceuticals, Nigeria",
          title: "Managing Director",
          period: "",
        },
        {
          company: "Everest Watches",
          title: "Director",
          period: "",
        },
        {
          company: "Viking Group, Hong Kong",
          title: "Marketing Head",
          period: "",
        },
      ],
      education: [
        {
          school: "University of Manchester, United Kingdom",
          degree: "Master's Degree (Science)",
        },
        { school: "Trichandra Campus, Nepal", degree: "Bachelor's Degree" },
      ],
    },
  },
  {
    slug: "ashok-pokhrel",
    name: "Ashok Pokhrel",
    role: "Director",
    category: "Leadership",
    photo: ashok,
    location: "Kathmandu, Nepal",
    socials: { facebook: "https://www.facebook.com/ashowk",twitter:"#", linkedin:"#" },
    bio: "He has been instrumental in driving strategic growth and organizational transformation in one of the country's most respected manufacturing brands. ",
    background: {
      summary:
        "Ashok Pokhrel brings over a decade of diverse experience in Nepal's financial and capital markets. Currently serving as the Managing Director of Nebico Limited, he has been instrumental in driving strategic growth and organizational transformation in one of the country's most respected manufacturing brands. With a strong foundation in investment banking, capital markets, and insurance, he has held key leadership roles across multiple sectors, offering expert guidance in investment consulting and portfolio management. His deep understanding of regulatory frameworks, corporate finance, and risk management enables him to navigate complex financial landscapes with insight and precision.",
      experience: [
        {
          company: "Capital Gain Investment Company Pvt. Ltd.",
          title: "Director",
          period: "2024 — Present",
          bullets: [
            "Drove multi‑sector strategic growth.",
            "Built leadership bench and processes.",
          ],
        },
      ],
      education: [
        // { school: "KU School of Management", degree: "MBA (Finance)" },
        // { school: "NCIT", degree: "B.E. Computer Engineering" },
      ],
    },
  },
  {
    "slug": "bhupindra-khattri",
    "name": "Mr. Bhupindra Khattri",
    "role": "Director",
    "category": "Leadership",
    "photo": bhupendra,
    "location": "",
    "socials": {
      "facebook": "https://www.facebook.com/bhupindra.khattri", twitter:"#", linkedin:"#"
    },
    "bio": "Mr. Khattri is recognized for his strategic leadership, governance insight, and commitment to creating sustainable growth across diverse sectors.",
    "background": {
      "summary": "Chairman of Swargabhumi Foundation and Director of Gaighat Jharana Resort. He has previously served as Director at Prabhu Capital Limited and Zenith Finance Limited. With more than 15 years of professional experience, Mr. Khattri has developed strong expertise in Real Estate, the Nepalese Capital Market, Hydropower, and Education.",
      "experience": [
        {
          "company": "Swargabhumi Foundation",
          "title": "Chairman",
          "period": "",
          "bullets": []
        },
        {
          "company": "Gaighat Jharana Resort",
          "title": "Director",
          "period": "",
          "bullets": []
        },
        {
          "company": "Prabhu Capital Limited",
          "title": "Director",
          "period": "",
          "bullets": []
        },
        {
          "company": "Zenith Finance Limited",
          "title": "Director",
          "period": "",
          "bullets": []
        }
      ],
      "education": []
    }
  }
  
  // {
  //   slug: "sneha-shrestha",
  //   name: "Sneha Shrestha",
  //   role: "Head of Operations",
  //   category: "Management",
  //   photo: "/images/team/sneha.jpg",
  //   location: "Lalitpur, Nepal",
  //   expertise: ["Ops", "Compliance", "Process"],
  //   socials: { linkedin: "#" },
  //   bio: "Orchestrates day‑to‑day operations and compliance.",
  // },
  // {
  //   slug: "ram-khadka",
  //   name: "Ram Khadka",
  //   role: "Investment Analyst",
  //   category: "Proposed",
  //   photo: "/images/team/ram.jpg",
  //   location: "Bhaktapur, Nepal",
  //   expertise: ["Equities", "Risk", "Modeling"],
  //   socials: { linkedin: "#", twitter: "#" },
  //   bio: "Focus on equity research and risk modeling.",
  // },
];
