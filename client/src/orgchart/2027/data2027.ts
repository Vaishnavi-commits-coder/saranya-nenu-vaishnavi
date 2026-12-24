import { DomainLead, OrgChartData } from "../types";

// Chapter Organizers
import dlSarvaniLeadImg from "./images/chapter-organizers/dl_sarvani_lead.jpg";
import bhanuPrakashCoLeadImg from "./images/chapter-organizers/bhanu_prakash_colead.jpg";

// WebDev
import sriHansikaLeadImg from "./images/webdev/sri_hansika_lead.png";
import amruthImg from "./images/webdev/amruth.png";
import santoshImg from "./images/webdev/santosh.png";
import sruthiSamiImg from "./images/webdev/sruthi_sami.png";

// CP
import pavanKumarLeadImg from "./images/cp/pavan_kumar_lead.jpg";
import khyathamPratikshaImg from "./images/cp/khyatham_pratiksha_reddy.jpg";
import pSaiCharanImg from "./images/cp/p_sai_charan.jpg";
import sNaveenImg from "./images/cp/s_naveen.jpg";

// AppDev
import saiRitheshLeadImg from "./images/appdev/sai_rithesh_lead.jpg";
import dPranaviImg from "./images/appdev/d_pranavi.jpg";
import satyaPrakashImg from "./images/appdev/satya_prakash.jpg";

// AIML
import akashLead2027Img from "./images/aiml/akash_lead_2027.jpg";
import kaushikPLeadImg from "./images/aiml/kaushik_p_lead.jpg";
import vikramadityaImg from "./images/aiml/vikramaditya_sai_p.jpg";
import jignaImg from "./images/aiml/jigna.jpg";

// Design and Social Media
import pavitraLeadImg from "./images/design/pavitra_lead.jpg";
import abdulRaheemLeadImg from "./images/design/abdul_raheem_lead.jpg";
import ashwithaImg from "./images/design/ashwitha.jpg";
import geethikaImg from "./images/design/geethika.jpg";
import krishnaTejaImg from "./images/design/krishna_teja.jpg";
import sriCharanImg from "./images/design/sri_charan.jpg";
import vaishnaviImg from "./images/design/vaishnavi.jpg";

// Hardware
import sriHarshithaLeadImg from "./images/hardware/sri_harshitha_lead.jpg";
import nithyaHasiniImg from "./images/hardware/nithya_hasini.jpg";
import nSiddharthaImg from "./images/hardware/n_siddhartha.jpg";

// Management
import rSathwikaLeadImg from "./images/management/r_sathwika_reddy_lead.jpg";
import vindyaDImg from "./images/management/vindya_d.jpg";
import anishImg from "./images/management/anish.jpg";
import nischalImg from "./images/management/nischal.jpg";
import rakshithaImg from "./images/management/rakshitha.jpg";

// Testing and Cybersecurity
import ashrayaLeadImg from "./images/testing-and-cybersecurity/ashraya_lead.jpg";
import vardhanLeadImg from "./images/testing-and-cybersecurity/vardhan_lead.jpg";
import bShashankImg from "./images/testing-and-cybersecurity/b_shashank.jpg";
import shaunAngelImg from "./images/testing-and-cybersecurity/shaun_angel.jpg";

// Women In Tech
import yasaswiniLeadImg from "./images/women-in-tech/yasaswini_lead.jpg";
import kampalliPallaviImg from "./images/women-in-tech/kampalli_pallavi.jpg";
import autiSahasraImg from "./images/women-in-tech/auti_sahasra.jpg";

export const chapterOrganizers2027 = [
  { name: "D L Sarvani", img: dlSarvaniLeadImg },
  { name: "Bhanu Prakash", img: bhanuPrakashCoLeadImg },
  { name: "Pavitra", img: pavitraLeadImg },
];

const order2027 = [
  "Co",
  "WebDev",
  "Management",
  "AppDev",
  "Akash",
  "CP",
  "Hardware",
  "Ashraya",
  "Pavitra",
  "Women In Tech",
  "Kaushik P",
  "Vardhan",
  "Abdul Raheem",
];

export function buildData2027(baseData: OrgChartData): OrgChartData {
  return {
    ...baseData,
    lead: { role: "", name: "D L Sarvani", img: dlSarvaniLeadImg },
    domainLeads: baseData.domainLeads
      .flatMap((domain) => {
        if (domain.role === "Outreach") {
          return [];
        }
        if (domain.role.trim() === "Co") {
          return {
            ...domain,
            name: "Bhanu Prakash",
            img: bhanuPrakashCoLeadImg,
            headerColor: "#4285F4",
          };
        }
        if (domain.role === "WebDev") {
          return {
            ...domain,
            name: "Sri Hansika Venigalla",
            img: sriHansikaLeadImg,
            headerColor: "#4285F4",
            coordinators: [
              { name: "Amruth", img: amruthImg },
              { name: "Santosh", img: santoshImg },
              { name: "Sruthi Sami", img: sruthiSamiImg },
            ],
          };
        }
        if (domain.role === "CP") {
          return {
            ...domain,
            name: "Pavan Kumar",
            img: pavanKumarLeadImg,
            headerColor: "#34A853",
            coordinators: [
              { name: "Khyatham Pratiksha Reddy", img: khyathamPratikshaImg },
              { name: "P Sai Charan", img: pSaiCharanImg },
              { name: "S Naveen", img: sNaveenImg },
            ],
          };
        }
        if (domain.role === "Management") {
          return {
            ...domain,
            name: "R. Sathwika Reddy",
            img: rSathwikaLeadImg,
            headerColor: "#FF73B0",
            coordinators: [
              { name: "Vindya D", img: vindyaDImg },
              { name: "Anish", img: anishImg },
              { name: "Nischal", img: nischalImg },
              { name: "Rakshitha", img: rakshithaImg },
            ],
          };
        }
        if (domain.role === "AIML") {
          const aimlCoordinators = [
            { name: "Vikramaditya Sai P", img: vikramadityaImg },
            { name: "Jigna", img: jignaImg },
          ];
          return [
            {
              ...domain,
              name: "Akash",
              img: akashLead2027Img,
              headerColor: "#4285F4",
              coordinators: aimlCoordinators,
            },
            {
              ...domain,
              name: "Kaushik P",
              img: kaushikPLeadImg,
              headerColor: "#4285F4",
              coordinators: aimlCoordinators,
            },
          ];
        }
        if (domain.role === "AppDev") {
          return {
            ...domain,
            name: "Sai Rithesh Domakuntla",
            img: saiRitheshLeadImg,
            headerColor: "#F9AB00",
            coordinators: [
              { name: "D Pranavi", img: dPranaviImg },
              { name: "Satya Prakash", img: satyaPrakashImg },
            ],
          };
        }
        if (
          domain.role === "Design and Social Media" &&
          domain.name === "Vishnu Vardhan"
        ) {
          return {
            ...domain,
            name: "Pavitra",
            img: pavitraLeadImg,
            headerColor: "#4285F4",
            coordinators: [
              { name: "Ashwitha", img: ashwithaImg },
              { name: "Geethika", img: geethikaImg },
              { name: "Krishna Teja", img: krishnaTejaImg },
              { name: "Sri Charan", img: sriCharanImg },
              { name: "Vaishnavi", img: vaishnaviImg },
            ],
          };
        }
        if (
          domain.role === "Design and Social Media" &&
          domain.name === "Tanmayee Kyram"
        ) {
          return {
            ...domain,
            name: "Abdul Raheem",
            img: abdulRaheemLeadImg,
            headerColor: "#4285F4",
            coordinators: [
              { name: "Ashwitha", img: ashwithaImg },
              { name: "Geethika", img: geethikaImg },
              { name: "Krishna Teja", img: krishnaTejaImg },
              { name: "Sri Charan", img: sriCharanImg },
              { name: "Vaishnavi", img: vaishnaviImg },
            ],
          };
        }
        if (domain.role === "Hardware") {
          return {
            ...domain,
            name: "Sri Harshitha Yalla",
            img: sriHarshithaLeadImg,
            headerColor: "#FF73B0",
            coordinators: [
              { name: "Nithya Hasini", img: nithyaHasiniImg },
              { name: "N Siddhartha", img: nSiddharthaImg },
            ],
          };
        }
        if (
          domain.role === "Testing and Cybersecurity" &&
          domain.name === "Shahid Ameed"
        ) {
          return {
            ...domain,
            name: "Ashraya",
            img: ashrayaLeadImg,
            headerColor: "#34A853",
            coordinators: [
              { name: "B Shashank", img: bShashankImg },
              { name: "Shaun Angel", img: shaunAngelImg },
            ],
          };
        }
        if (
          domain.role === "Testing and Cybersecurity" &&
          domain.name === "Harshitha Mandadi"
        ) {
          return {
            ...domain,
            name: "Vardhan",
            img: vardhanLeadImg,
            headerColor: "#34A853",
            coordinators: [
              { name: "B Shashank", img: bShashankImg },
              { name: "Shaun Angel", img: shaunAngelImg },
            ],
          };
        }
        if (domain.role === "Women In Tech") {
          return {
            ...domain,
            name: "Yasaswini",
            img: yasaswiniLeadImg,
            headerColor: "#F9AB00",
            coordinators: [
              { name: "Pallavi Kampalli", img: kampalliPallaviImg },
              { name: "Auti Sahasra", img: autiSahasraImg },
            ],
          };
        }
        return domain;
      })
      .sort((a, b) => {
        const keyOf = (d: DomainLead) =>
          d.role.trim() === "Co"
            ? "Co"
            : order2027.includes(d.name)
              ? d.name
              : d.role;
        return order2027.indexOf(keyOf(a)) - order2027.indexOf(keyOf(b));
      }),
  };
}
