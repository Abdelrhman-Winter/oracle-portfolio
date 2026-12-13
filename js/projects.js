/* =====================================================================
   YOUR PROJECTS. Edit this file to change the "Selected work" cards.

   For each project you can set:
     title    name shown on the card
     tag      small label on the image (Report, APEX, Full stack ...)
     meta     one line under the title (client, tools)
     summary  one or two sentences under the title
     did      list of bullets shown on hover: what you did
     stack    list of tools shown on hover: what you used
     live     link to the running site, for example "https://my-app.vercel.app"
     github   link to the repository, for example "https://github.com/Abdelrhman-Winter/zad-pos"
     logo     client logo shown on the card, for example "assets/projects/ssem.png"
     image    screenshot, for example "assets/projects/zad-pos.jpg"
              (put the file in assets/projects/). Leave it out to keep the colored card.
     note     text shown on hover when there is no link (for private client work)

   Buttons only appear for the links you fill in.
   ===================================================================== */
window.PROJECTS = [
  {
    title: "Half Million", tag: "Report", mod: "BI", meta: "Client project \u00b7 Reports and BI dashboards",
    summary: "Built and maintained reports and BI dashboards on Oracle Fusion.",
    did: ["Built reports on Oracle Fusion", "Maintained them after delivery"],
    stack: ["Oracle Fusion", "BI reports", "BI dashboards"],
    note: "Client work, so there is no public link",
    logo: "assets/projects/half-million.png",
    grad: "var(--g1)",
    snip: '<xsl:for-each select="G_LINES">\n  <fo:table-row>\n    <xsl:value-of select="AMOUNT"/>'
  },
  {
    title: "SSEM", tag: "Report", mod: "BI", meta: "Client project \u00b7 Reports and BI dashboards",
    summary: "Reports and BI dashboards on Oracle Fusion, built and maintained.",
    did: ["Built reports on Oracle Fusion", "Maintained them after delivery"],
    stack: ["Oracle Fusion", "BI reports", "BI dashboards"],
    note: "Client work, so there is no public link",
    logo: "assets/projects/ssem.png",
    grad: "var(--g2)",
    snip: '<dataModel>\n  <sqlStatement name="Q_MAIN">\n    SELECT ... FROM ...'
  },
  {
    title: "Saudi Cement", tag: "APEX \u00b7 OIC", mod: "SCC", meta: "Client project \u00b7 Reports, Oracle APEX, OIC and VBS",
    summary: "Developed reports, built Oracle APEX pages, supported OIC integrations and resolved issues in Visual Builder Studio.",
    did: ["Developed reports", "Built Oracle APEX pages", "Supported OIC integrations", "Resolved issues in Visual Builder Studio (VBS)"],
    stack: ["Oracle APEX", "Oracle Integration Cloud", "Visual Builder Studio", "Oracle Fusion", "Reports"],
    note: "Client work, so there is no public link",
    logo: "assets/projects/saudi-cement.png",
    grad: "var(--g3)",
    snip: "BEGIN\n  apex_util.set_session_state(\n    'P12_ID', :P11_ID);"
  },
  {
    title: "Yamama Supplier", tag: "Integration", mod: "YCC", meta: "Yamama Cement Co. \u00b7 Reports and OIC",
    summary: "Delivered reports and supported OIC integrations.",
    did: ["Delivered reports", "Supported OIC integrations"],
    stack: ["Oracle Integration Cloud", "Oracle Fusion", "Reports"],
    note: "Client work, so there is no public link",
    logo: "assets/projects/yamama.png",
    grad: "var(--g5)",
    snip: '<integration name="YCC_SUPPLIER">\n  <trigger type="REST"/>\n  <invoke connection="ERP"/>'
  },
  {
    title: "Zad POS", tag: "Full stack", mod: "POS", meta: "Point of sale \u00b7 2024",
    summary: "Order management with discounts, taxes and receipts, plus inventory, table reservations and a metrics dashboard.",
    did: ["Order management with discounts, taxes and receipts", "Product inventory", "Table reservations", "Metrics dashboard"],
    stack: ["React", "Next.js", "Tailwind CSS", "Recharts", "TypeScript"],
    live: "", github: "https://github.com/Abdelrhman-Winter/POS", image: "",
    grad: "var(--g6)",
    snip: "export default function Orders() {\n  const [tables] = useTables();\n  return <Dashboard />;"
  },
  {
    title: "Tech-Haven", tag: "Full stack", mod: "SHOP", meta: "E-commerce platform",
    summary: "Custom storefront with product management, order processing and Stripe payments.",
    did: ["Custom storefront", "Product management", "Order processing", "Stripe payments"],
    stack: ["Next.js", "Payload CMS", "Stripe", "GraphQL", "TypeScript"],
    live: "", github: "https://github.com/Abdelrhman-Winter/ECommerce-next.jsNo1", image: "",
    grad: "var(--g7)",
    snip: "query Products {\n  products { id name price }\n}"
  },
  {
    title: "Blood Donation System", tag: "Graduation", mod: "A+", meta: "Graduation project \u00b7 10/2022 \u2013 06/2023",
    summary: "Appointment booking by time and location, hospital dashboards and a central admin panel. Grade: A+.",
    did: ["Appointment booking by time and location", "Hospital admin dashboards to accept or reject requests", "Central admin panel"],
    stack: ["Node.js", "Express", "MongoDB"],
    live: "", github: "https://github.com/Abdelrhman-Winter/blood-Donation", image: "",
    grad: "var(--g8)",
    snip: "app.post('/appointments',\n  async (req, res) => {\n    // book by time and location"
  }
];
