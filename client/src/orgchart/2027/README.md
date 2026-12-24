# 2027 Org Chart Assets & Data

All code, styles, and media (JPG/PNG) displayed when **2027** is selected in `client/src/pages/OrgChart-new.tsx` are organized in this folder.

## Files

- `data2027.ts` — Defines `chapterOrganizers2027` and `buildData2027(baseData)` (leads, coordinators, colors, and grid ordering).
- `ChapterOrganizers2027.tsx` — The pink **Chapter Organizers** section shown only when `year === 2027`.
- `../types.ts` — Shared TypeScript interfaces (`Person`, `Coordinator`, `Volunteer`, `DomainLead`, `OrgChartData`).

## Team & Image Map (`images/`)

### Chapter Organizers (`images/chapter-organizers/`)
- **D L Sarvani** (Chapter Lead / Organizer) — `dl_sarvani_lead.jpg`
- **Bhanu Prakash** (Co Lead / Organizer) — `bhanu_prakash_colead.jpg`
- **Pavitra** (Organizer) — `../design/pavitra_lead.jpg`

### Doodles (`images/doodles/`)
- `arrow-pink.png` — Left doodle arrow in the Chapter Organizers section
- `arc-pink.png` — Bottom-right arc doodle in the Chapter Organizers section

### Domains

| Domain | Header Color | Lead(s) | Coordinators | Folder |
| --- | --- | --- | --- | --- |
| Co | `#4285F4` | Bhanu Prakash | — | `images/chapter-organizers/` |
| WebDev | `#34A853` | Sri Hansika Venigalla (`sri_hansika_lead.jpg`) | Amruth (`amruth.jpg`), Santosh (`santosh.jpg`), Sruthi Sami (`sruthi_sami.jpg`) | `images/webdev/` |
| Management | `#FF73B0` | R. Sathwika Reddy (`r_sathwika_reddy_lead.jpg`) | Vindya D (`vindya_d.jpg`), Anish (`anish.jpg`), Nischal (`nischal.jpg`), Rakshitha (`rakshitha.jpg`) | `images/management/` |
| AppDev | `#F9AB00` | Sai Rithesh Domakuntla (`sai_rithesh_lead.jpg`) | D Pranavi (`d_pranavi.jpg`), Satya Prakash (`satya_prakash.jpg`) | `images/appdev/` |
| AIML | `#4285F4` | Akash (`akash_lead_2027.jpg`), Kaushik P (`kaushik_p_lead.jpg`) | Vikramaditya Sai P (`vikramaditya_sai_p.jpg`), Jigna (`jigna.jpg`) | `images/aiml/` |
| CP | `#34A853` | Pavan Kumar (`pavan_kumar_lead.jpg`) | Khyatham Pratiksha Reddy (`khyatham_pratiksha_reddy.jpg`), P Sai Charan (`p_sai_charan.jpg`), S Naveen (`s_naveen.jpg`) | `images/cp/` |
| Hardware | `#FF73B0` | Sri Harshitha Yalla (`sri_harshitha_lead.jpg`) | Nithya Hasini (`nithya_hasini.jpg`), N Siddhartha (`n_siddhartha.jpg`) | `images/hardware/` |
| Testing and Cybersecurity | `#34A853` | Ashraya (`ashraya_lead.jpg`), Vardhan (`vardhan_lead.jpg`) | B Shashank (`b_shashank.jpg`), Shaun Angel (`shaun_angel.jpg`) | `images/testing-and-cybersecurity/` |
| Design and Social Media | `#4285F4` | Pavitra (`pavitra_lead.jpg`), Abdul Raheem (`abdul_raheem_lead.jpg`) | Ashwitha (`ashwitha.jpg`), Geethika (`geethika.jpg`), Krishna Teja (`krishna_teja.jpg`), Sri Charan (`sri_charan.jpg`), Vaishnavi (`vaishnavi.jpg`) | `images/design/` |
| Women In Tech | `#F9AB00` | Yasaswini (`yasaswini_lead.jpg`) | Pallavi Kampalli (`kampalli_pallavi.jpg`), Auti Sahasra (`auti_sahasra.jpg`) | `images/women-in-tech/` |

> **Note:** Outreach is excluded from the 2027 org chart. The shared Faculty Advisor (`Bharath Sir`) and structural UI doodles (`brackets.png`, `arrow.png`, `arc.png`, `star.png`, `slants.png`, `doodles.png`) are inherited from the base org chart assets.
