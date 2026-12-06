import iitKharagpur from "../../public/images/iitkgp-logo.png";
import ieeeComSoc from "../../public/images/ieee-comsoc-transparent.png";
import ieeeIndiaCouncil from "../../public/images/ieee-india-council.png";
import nptel from "../../public/images/nptel.png";
import technoCollege from "../../public/images/techno-college-of-engineering-agartala.png";

const host = { name: "IIT Kharagpur", logo: iitKharagpur };

const associates = [
  { name: "IEEE ComSoc", logo: ieeeComSoc },
  { name: "IEEE India Council", logo: ieeeIndiaCouncil },
  { name: "NPTEL", logo: nptel },
] as const;

const knowledgePartner = { name: "Techno College of Engineering Agartala", logo: technoCollege };

export const partnerGroups = [
  { title: "Host", members: [host] },
  { title: "Associates", members: associates },
  { title: "Local Host Organization", members: [knowledgePartner] },
] as const;

export const headerPartners = [host, ...associates, knowledgePartner] as const;
