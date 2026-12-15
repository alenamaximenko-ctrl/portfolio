import bench11 from "@/assets/vicv/bench-11.png.asset.json";
import bench12 from "@/assets/vicv/bench-12.png.asset.json";

export interface VicvSubpageBlock {
  type: "h2" | "p" | "ul" | "img" | "note" | "card" | "table";
  text?: string;
  items?: string[];
  src?: string;
  alt?: string;
  title?: string;
  headers?: string[];
  rows?: string[][];
}

export const EN_VICV_SUBPAGES: Record<string, { title: string; blocks: VicvSubpageBlock[]; sources?: string[] }> = {
  benchmarking: {
    title: "Benchmarking. Takeaways: what matters",
    blocks: [
      { type: "img", src: bench11.url, alt: "App onboarding reviews" },
      { type: "h2", text: "1. Introduce the value upfront" },
      { type: "p", text: "For a new app, begin with two or three screens explaining why it exists and what it offers the user." },
      { type: "h2", text: "2. Branch by role" },
      { type: "p", text: "Split the audience immediately: ‘Are you hiring or looking for work?’ Then show benefits and steps tailored to the selected role — candidate or employer." },
      { type: "img", src: bench12.url, alt: "App onboarding reviews" },
      { type: "h2", text: "3. Group questions by meaning" },
      { type: "p", text: "Divide questions into logical sections. Bumble, for example, first asks what a person is looking for and only then moves on to the profile and personalization." },
      { type: "h2", text: "4. Keep it engaging" },
      { type: "p", text: "When a questionnaire contains many questions, as in dating, health, or meditation apps, use several techniques to prevent drop-off:" },
      { type: "ul", items: ["Break up the survey with explainer screens showing why the data is needed and how it helps the user.", "Add encouraging success screens.", "Separate questions into meaningful groups — for example, ‘what you are looking for’ and ‘tell us about yourself’." ] },
      { type: "h2", text: "5. Vary the interface" },
      { type: "p", text: "To keep the questionnaire from feeling like a dull form, present questions in different ways: cards, sliders, and tag selection." },
      { type: "h2", text: "6. Technical and commercial screens" },
      { type: "p", text: "Near the end of the flow, prompt users to enable notifications and, if relevant, show the paid-subscription screen." },
    ],
  },
  horeca: {
    title: "Labor market analysis and hiring specifics in HoReCa",
    blocks: [
      { type: "p", text: "We conducted 13 interviews with restaurant and café owners and hotel-chain HR teams. These were the main employer pain points." },
      { type: "h2", text: "1. Severe staff turnover and its cost" },
      { type: "ul", items: ["Average frontline-staff turnover — waiters, cooks, and bartenders — in the restaurant industry reaches 30–70% within the first three months.", "Recruiting and onboarding one new frontline employee costs a restaurant an average of 15,000–40,000 rubles in direct expenses: shift onboarding, training, taxes, and uniform."] },
      { type: "note", text: "Takeaway: reducing time to hire and retaining an employee for at least 12 months instead of three pays back hiring costs fourfold." },
      { type: "h2", text: "2. The race for response speed" },
      { type: "ul", items: ["Because venues compete fiercely for staff, a good waiter or cook stays on the market for only 24–48 hours on average. They apply to dozens of places at once.", "Slow hiring kills conversion: recruiters who take longer than a day to review applications or fail to respond quickly lose up to 80% of candidates."] },
      { type: "h2", text: "3. Hiring blind and the importance of soft skills" },
      { type: "ul", items: ["Hospitality depends on human interaction. A cook or barista can learn a particular coffee machine or menu in a few days, but empathy, warmth, and resilience are almost impossible to teach.", "A text CV does not reveal a person's soft skills. Recruiters therefore waste time on interviews with people who do not fit the venue's atmosphere."] },
      { type: "note", text: "Takeaway: video introductions in candidate profiles solve this problem. In 30 seconds, a recruiter can assess how a candidate presents and communicates before meeting them." },
      { type: "h2", text: "4. Ghosting and interview no-shows" },
      { type: "ul", items: ["Up to 40% of HoReCa candidates never attend an in-person interview or trial shift and simply stop responding."] },
    ],
  },
  zoomers: {
    title: "Candidate persona: how young people look for work",
    blocks: [
      { type: "p", text: "Research audience: people aged 18–30 — students, first-time workers, seasonal staff, recent migrants, and employees changing jobs within HoReCa." },
      { type: "p", text: "This desk research draws on:" },
      { type: "ul", items: ["The European EDHEC / Gen Z Lab / JobTeaser study: 9,332 respondents aged 18–30 in France, Germany, the UK, Belgium, Spain, Italy, and Luxembourg.", "European Labour Authority data on HoReCa market structure, mobile workers, and staff shortages.", "A study of people aged 23–35 in Italy. Its figures are useful as an indicator for Southern Europe, but should not be extrapolated mechanically to the whole continent (GenerationShip / Unipol).", "Official EU rules on pay transparency and AI in hiring."] },
      { type: "h2", text: "How they search for jobs" },
      { type: "h2", text: "1. Search has become multi-channel" },
      { type: "p", text: "Young candidates do not rely on one service. They browse job boards, social media, brand career pages, chats, and personal networks at the same time. In the Italian study of people aged 23–35, the most-used channels were online listings (52%), social media (33%), referrals (32%), and apps (21%); 24% used agencies or recruiters." },
      { type: "card", title: "What this means for ViCV", items: ["ViCV needs not only in-app search and applications, but easily shareable listings: links, QR codes, deep links, and cards for WhatsApp, Telegram, and Instagram.", "Candidates must be able to return quickly to saved listings: HoReCa job searches often happen on the go, between shifts, or while studying.", "Social proof should be built in: invite a friend, referral links, or a ‘friend worked here’ marker — with user consent."] },
      { type: "h2", text: "2. Job search as an ongoing state" },
      { type: "p", text: "Young people are not only looking for their first job. Many are already employed but continue to monitor better opportunities. In the Unipol study, 46% of employed young people were actively job-hunting. About 66% of Gen Z see frequent job changes as key to career growth, and 30% of young professionals changed jobs in the previous year." },
      { type: "card", title: "What this means for ViCV", items: ["Do not build ViCV only for unemployed people.", "Support passive search with hidden profiles, preferred shift and salary settings, and alerts for matching listings.", "Let people apply before leaving their current job, with notes such as ‘available for interviews after 4 pm’ or ‘can start on 1 September’." ] },
      { type: "h2", text: "3. Before applying" },
      { type: "p", text: "Young candidates evaluate employers as actively as employers evaluate them. A restaurant or hotel name is not enough: atmosphere, team, real working conditions, reviews, and clear rules all matter. Gen Z expects modern tools, from tablet POS systems to convenient internal messaging, and does not want paper forms.\n\nIn a pan-European study, candidates responded more often to listings that stated salary and employer values, and expected a hiring decision within one or two weeks." },
      { type: "card", title: "Implication for ViCV", items: ["The employer card should not be a secondary page; it should be part of the decision to apply."] },
      { type: "h2", text: "Expectations and constraints" },
      { type: "table", headers: ["What matters to candidates", "What this means for ViCV", "How to implement it"], rows: [
        ["Transparent pay", "Candidates need to know whether applying is worthwhile before recording a video", "Mandatory salary or rate, currency, gross/net, tips, bonuses, and overtime pay"],
        ["Predictable schedule", "Flexibility matters enormously in HoReCa", "Shifts, weekly hours, evenings and nights, days off, start date, and seasonality"],
        ["Fast response", "Employer silence destroys trust in the platform", "Application status, response deadline, automatic reminders, and automatic listing closure"],
        ["Atmosphere and team", "Candidates choose an environment, not only a role", "Employer video, workplace photos, team, working language, and service style"],
        ["Growth and training", "Especially important for entry-level roles and career transitions", "Training-from-scratch badges, mentoring, paid trial shifts, and career paths"],
        ["Safety and rights", "Critical for migrants, students, and seasonal workers", "Contract type, legal employment, right to work, housing, meals, insurance, and support contacts"],
      ] },
      { type: "p", text: "Work–life balance is a key goal for young people: six out of ten respondents in the European study ranked it first. They also want dialogue with managers, clear prospects, and greater schedule flexibility. Flexible hours, free weekends and holidays, and limits on work outside agreed hours are especially valued." },
      { type: "h2", text: "What is specific to HoReCa" },
      { type: "p", text: "HoReCa is a genuinely young and mobile market. In 2023, tourism industries — largely including HoReCa — accounted for more than 10.4 million EU jobs; over 20% of HoReCa employees were 24 or younger. Yet this market is more complex than conventional white-collar hiring:" },
      { type: "ul", items: ["Part-time, temporary, and short-term contracts are common because demand depends on season, day of the week, and tourist flow.", "Mobile workers made up 19% in 2022, while 12.6% were non-EU citizens. Language, documentation, right to work, and clear employment terms are therefore critical.", "Staff shortages persist among cooks, chefs, waiters, and other hospitality roles.", "Wages are below the EU average, while non-standard hours are more common."] },
      { type: "h2", text: "Fields the candidate profile should include" },
      { type: "p", text: "A standard CV is not enough for these roles. It should not simply be replaced by an attractive video, but by a structured profile that quickly answers an employer's operational questions:" },
      { type: "ul", items: ["City, commuting radius, and willingness to relocate.", "Right-to-work status in the relevant country.", "Availability: start date, days, evening or night shifts, and seasonal work.", "Languages and proficiency levels.", "Role and hard skills: barista, bartender, waiter, host or hostess, commis chef, sous-chef, housekeeping, reception, POS systems, HACCP or food safety, wine knowledge, specialty coffee, and more.", "Experience by venue type: fine dining, casual dining, hotel, beach club, bakery, café, fast casual, or catering.", "Preferred contract and minimum expected pay.", "References or verified experience — optional."] },
      { type: "h2", text: "Optimal mechanics" },
      { type: "ul", items: ["Candidates first see salary, schedule, location, contract type, and requirements.", "They then complete a short, structured skills profile.", "The video is short — 30–45 seconds — and answers one clear question.", "Video is optional and may be replaced with an audio or text answer.", "Employers first see skills, languages, availability, and experience, and open video separately. This reduces decisions based only on appearance."] },
      { type: "h2", text: "What not to do with video" },
      { type: "p", text: "Do not create AI scores for charisma, confidence, friendliness, cultural fit, or emotion inferred from face and voice. The EU AI Act prohibits AI emotion inference in the workplace except for narrow medical or safety cases." },
      { type: "card", title: "In practice, this means", items: ["Video may be shown to employers as voluntary candidate material.", "Candidates must not be ranked automatically by facial expression, tone of voice, or an emotional profile.", "Explicit consent, visibility settings, a retention period, deletion controls, and a clear explanation of who can see the video are required.", "Subtitles, a text alternative, and an accessible path are needed for people with disabilities, anxiety, poor connectivity, or limited local-language proficiency."] },
      { type: "h2", text: "Listing transparency as a product standard" },
      { type: "p", text: "EU pay-transparency rules require candidates to receive a starting salary or range in the listing or before the interview; employers also cannot ask for salary history. Implementation varies by country, but ViCV should make the pay range mandatory now." },
      { type: "card", title: "Minimum ViCV listing standard", items: ["Salary or hourly rate.", "Gross or net and currency.", "Tips, service charge, and bonuses.", "Contract type.", "Shifts and weekly hours.", "Location and travel or housing costs, if applicable.", "Working language.", "Document requirements.", "Start date.", "Employer's committed response time."] },
    ],
    sources: ["EDHEC / Gen Z Lab / JobTeaser", "European Labour Authority (ela.europa.eu)", "GenerationShip / Unipol", "commission.europa.eu — pay transparency", "eur-lex.europa.eu — EU AI Act"],
  },
};
