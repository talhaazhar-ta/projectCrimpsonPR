// Content for /global-media and the world map. Edit copy here, not in components.
// The map shows regions, industries and formats. It is not a list of individual outlets.

export const mediaHero = {
  kicker: "Global media network",
  title: "3,000+ media outlets. One global network.",
  lead: "We work with media opportunities across regions and industries, from regional publications to international business, technology and lifestyle media.",
};

export type Region = {
  id: string;
  name: string;
  /** Marker position in the map's 100 x 47 viewBox. */
  x: number;
  y: number;
  text: string;
};

// TODO(client): review the regional notes.
export const regions: Region[] = [
  { id: "north-america", name: "North America", x: 22.2, y: 14.2, text: "National business and technology media, trade publications and regional outlets across the United States and Canada." },
  { id: "latin-america", name: "Latin America", x: 33.9, y: 32.5, text: "Business, startup and lifestyle media in Spanish and Portuguese-speaking markets." },
  { id: "europe", name: "Europe", x: 53.3, y: 11.5, text: "Business, finance and industry media across the United Kingdom and continental Europe." },
  { id: "middle-east", name: "Middle East", x: 62.5, y: 19.8, text: "Business, investment and lifestyle media across the Gulf and the wider region." },
  { id: "africa", name: "Africa", x: 55.6, y: 26.5, text: "Business, technology and entrepreneurship media across the continent's main markets." },
  { id: "asia", name: "Asia", x: 77.8, y: 16.5, text: "Technology, business and startup media across South, Southeast and East Asia." },
  { id: "australia", name: "Australia", x: 87.2, y: 36.5, text: "National business, technology and lifestyle media in Australia and New Zealand." },
];

export const industries = [
  "Business", "Technology", "AI", "Finance", "Entrepreneurship", "Healthcare", "Lifestyle", "Fashion", "Real Estate",
  "Education", "Travel", "Sports", "Entertainment",
];

export const formats = ["Online", "Print", "Podcast", "Interview", "Feature", "Press Release", "Video", "Thought Leadership"];

export const mediaFinder = {
  kicker: "Find your media",
  title: "Where should your story appear?",
  text: "Choose a region, the industries you work in and the formats you have in mind. Send us the selection and we will reply with the media that fit.",
  cta: "Find the right media for your story",
};

export const mediaHow = {
  kicker: "How it works",
  title: "From your story to the right outlet",
  steps: [
    { no: "01", title: "Story", text: "We find the angle in your news, expertise or data that an editor would want." },
    { no: "02", title: "Match", text: "We select outlets by region, industry and format, based on who you need to reach." },
    { no: "03", title: "Publish", text: "We pitch, coordinate and follow each piece through to publication and reporting." },
  ],
};

export const mediaCta = {
  kicker: "Global media network",
  title: "Find the right media for your story",
  text: "Tell us who you want to reach. We will recommend the outlets, formats and markets that fit.",
};
