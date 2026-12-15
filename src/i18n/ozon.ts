import { ozonSections, type OzonNode } from "@/data/ozonCase";

// Editorial English copy from Ozon_Seller_Case_English.docx.
// Only copy is overridden; media, node order, and interactions remain shared.
const copy: Partial<OzonNode>[][] = [
  [
    { items: ["UX", "Data Visualization", "Web and Mobile"], achievement: "2nd place in the Ozon Product Design Challenge" },
    { text: "Buyer Profile in Ozon Seller" },
    { text: "Who are all these people and why aren't they buying?" },
    { text: "I turned customer data into an interface that helps sellers understand their audience and choose their next step: improve a product listing, set up a messaging campaign, or rethink delivery." },
    { paragraphs: ["**The challenge:** Design a new audience analytics section that helps sellers make decisions about growing their business and promoting their products.", "**My contribution:** Research, user flow, data visualization, UI, and illustrations."] },
    { text: "The brief" },
    { description: "The original competition brief." },
    { text: "I was not provided with the original screen for this particular section. The example shown here is another analytics section in Ozon Seller, which I used to study the existing interface.", description: 'The complete desktop screen for the "Didn’t complete an order" segment, alongside one mobile screen.', caption: "From a quick audience overview to data, explanations, and actions." },
  ],
  [
    { text: "They added it to their cart. What happened next?" },
    { text: "The brief focused on customers who had added a product to their cart or favorites in the past 90 days but had not placed an order." },
    { text: "The data was already provided: audience size, gender and age, location, average order value, and popular categories. My task was to turn it into a clear, usable section of the seller dashboard." },
    { text: "How can sellers put this data to use?" },
    { text: "For sellers, the value lies in understanding both who their customers are and what they could try next. For the platform, it means helping sellers use tools that support sales growth. That is why I built the page around the transition from data to decisions." },
  ],
  [
    { text: "Discovery research" },
    { text: "When there's no one to ask" },
    { text: "As this was a competition project, I could not ask the team follow-up questions, access product analytics, or request additional research. I had to build the context myself." },
    { text: "I studied Ozon's seller knowledge base and educational materials. I explored the existing path through the dashboard's analytics and learned how the tools for messaging campaigns, product listings, and inventory shipments worked. Ozon Design resources and articles on Habr helped me understand the product's visual language and its approach to AI assistants." },
    { description: "A collage of Ozon's knowledge base and educational materials, alongside the existing path to customer analytics.", caption: "I mapped out the actions already available to sellers and how they could connect to the data in the brief." },
    { title: "I interviewed several entrepreneurs", paragraphs: ["For people running a business, time is often the scarcest resource. Supplies, production, taxes, and other responsibilities all compete for attention, leaving little capacity for a deep dive into analytics. Entrepreneurs also handle many work tasks on their phones.", "**Design takeaway**", "Save sellers time by providing ready-to-use insights and suggested actions. Keep the detailed data available for anyone who needs to explore further.", "The mobile version should be a fully functional work tool: sellers should be able to view their metrics and act on a recommendation directly from their phones."] },
  ],
  [
    { text: "Hypotheses and solution" },
    { text: "Get the big picture first, then dig deeper" },
    { text: "I assumed that sellers would check analytics in between other tasks. Most Ozon sellers are sole proprietors or self-employed individuals (71.3%, according to Ozon). In other words, they are not professional business analysts. I therefore chose a two-level structure: a quick overview and recommendations at the top, followed by details for a selected metric and deeper analysis supported by AI." },
    { title: "Main hypothesis", paragraphs: ["Connecting a short insight, detailed analytics, and an available action would make it easier for sellers to understand how to use the data in their work."] },
    { text: "I first developed one coherent flow: understand the segment, choose a metric, explore the details, and take action. I then brought the same logic to mobile. This helped me stay focused on the seller's task." },
    { steps: ["01. Understand the segment", "02. Choose metrics", "03. Explore the data", "04. Take action"] },
  ],
  [
    { text: "From a buyer profile to the next step" },
    { text: "An overview for sellers in a hurry" },
    { text: "At the top of the page, I showed the audience size and three possible actions: offer bonus points, improve product listing content, and speed up delivery to different regions. This lets sellers see the section's value before diving into charts." },
    { description: "The top of the page, showing audience size and three illustrated recommendations.", caption: "The first screen explains the segment and suggests possible actions." },
    { text: "Details for one category at a time" },
    { text: "Below are four cards: demographics, average order value, location, and categories. Each includes a brief insight. A blue outline highlights the selected card, with its details displayed underneath." },
    { description: "Buyer profile cards with brief insights and access to the details of the selected metric." },
    { text: "An explanation right next to the action" },
    { text: "In the average order value view, sellers can see the distribution of abandoned order values, read an explanation and recommendation, and then move on to creating a messaging campaign. The data and the action share the same context." },
    { text: "The AI section adds a written explanation to the chart. I included source links and a notice about possible inaccuracies so users could verify the insight." },
    { description: 'The average order value view, showing the distribution of abandoned order values, an AI explanation, recommendations, and a "Create a campaign" button.', caption: "Sellers can move from a specific metric to a tool that lets them try out the recommendation." },
    { text: "I used different formats for different types of data: bar charts for age and order values, regional blocks for location, and names and tags for categories. This makes it easier to compare what matters for each metric." },
    { description: "Switching between metrics and opening detailed analytics in Ozon Seller." },
  ],
  [
    { text: "The mobile version" },
    { text: "On a smaller screen, I kept the same sequence: overview, brief insight, details, action. I arranged the cards vertically and made them expandable. Within each card, users can switch between the AI explanation and recommendations." },
    { text: "This keeps the focus on the selected question rather than showing all the analytics at once." },
    { description: 'The mobile version, with a segment overview and an expanded "Average order value" card containing an explanation and an action button.', caption: "Choose a metric first, then explore the details and recommendation." },
  ],
  [
    { text: "Testing and presentation" },
    { text: "I tested my solution with users" },
    { title: "Participants", paragraphs: ["Two small business owners with no experience selling on Ozon, and one participant with marketplace experience."] },
    { text: "Two entrepreneurs described the tool as easy to use and understand. The third participant worked out how to find the data they needed but spent most of their time at the top of the page, with the illustrated cards." },
    { text: "This provided some initial observations about the interface's clarity. Assessing the value of the recommendations for Ozon sellers would require a separate study with that audience." },
    { text: "What presenting to the Ozon team added" },
    { text: "In the second stage of the competition, I presented and defended my solution to Ozon's design leads and senior designers. I explained how I had gathered context and why I had chosen this structure. I placed second in the competition." },
    { text: "One piece of feedback concerned the first screen: adding direct action buttons to the recommendations at the top would let people act without having to explore the detailed analytics." },
    { title: "I added buttons to the recommendation cards at the top", paragraphs: ["Sellers can now start working with the segment immediately, without having to dig into the analytics."] },
    { description: "The revised recommendation cards with action buttons on desktop and mobile." },
  ],
  [
    { text: "Metrics" },
    { text: "How I would measure the solution's value" },
    { text: "The solution was not launched, so these metrics are a plan for evaluation after implementation. I would want to understand whether the section helps sellers move from exploring their audience to taking a specific action." },
    { cards: [
      { metrics: "Section reach · Repeat visits", title: "Are sellers using analytics?", text: "I would track the share of active sellers who open the section each month and how many return the following month. This would help show whether analytics is becoming part of their regular workflow." },
      { metrics: "Action completion rate · Recommendation CTR", title: "Do they move from data to action?", text: "The main metric would be the share of visitors to the section who complete a suggested action, such as creating a messaging campaign. I would also track button clicks and action completion after the click to identify where sellers drop off." },
      { metrics: "Purchase conversion · Seller revenue", title: "Do those actions help the business?", text: "For recommendations related to abandoned orders, I would measure changes in the share of interested shoppers who go on to make a purchase, along with seller revenue. I would assess the effect against a control group, since pricing, promotions, and delivery also affect sales." },
    ] },
  ],
  [
    { text: "Illustration" },
    { text: "I generated illustrations in the Ozon Seller style" },
    { text: "For this project, I generated illustrations in Ozon's visual style. They draw attention to the recommendations at the top of the page and help distinguish the suggested actions: offer bonus points, improve a product listing, or speed up delivery." },
    { description: "Illustrations created for the Ozon Seller recommendations and the competition presentation." },
  ],
  [
    { text: "Takeaways" },
    { text: "In this project, I independently explored the problem, connected data to recommendations, and designed both web and mobile versions of the section. Testing provided initial observations, while presenting the solution helped refine the path to action." },
    { text: "The solution was not launched, so I do not have data on its impact on sales. If implemented, I would check whether sellers return to the section, follow recommendations to the relevant tools, and complete their chosen action. I would evaluate the impact on purchases separately, accounting for other factors." },
    { description: "An excerpt from the organizers' message confirming Alena Maximenko's second-place result." },
  ],
];

export const ozonSectionsEn: OzonNode[][] = ozonSections.map((section, i) =>
  section.map((node, j) => ({ ...node, ...copy[i]?.[j] })),
);

export const ozonRelatedCopy = {
  vicv: { title: "ViCV: finding work in hospitality without a résumé", description: "A UX audit and onboarding redesign for a job-search app serving restaurants and hotels in Europe." },
  "self-employed": { title: "A dashboard for self-employed professionals", description: "A desktop redesign built around users' tasks and habits." },
};