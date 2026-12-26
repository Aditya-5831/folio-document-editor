export const templates = [
  {
    id: "blank",
    label: "Blank Document",
    imageUrl: "/blank-document.svg",
    initialContent: "",
  },
  {
    id: "software-proposal",
    label: "Sotware Development Proposal",
    imageUrl: "/software-proposal.svg",
    initialContent: `
    <div data-type="software-proposal-cover">
      <p>SOFTWARE</p>
      <p>DEVELOPMENT</p>
      <p>PROPOSAL</p>
      <p>Prepared for</p>
      <p>Client's name</p>
      <p>Client's company name</p>
      <p>Prepared by</p>
      <p>Your name</p>
      <p>Your company name</p>
    </div>
  `,
  },
  {
    id: "project-proposal",
    label: "Project Proposal",
    imageUrl: "/project-proposal.svg",
    initialContent: ` 
    <div data-type="project-proposal-cover">
      <h1>Project Name</h1>
      <p>09.04.20XX</p>
      <p>Your Name</p>
      <p>Your Company</p>
      <p>123 Your Street</p>
      <p>Your City, ST 12345</p>
    </div>`,
  },
  {
    id: "business-letter",
    label: "Business Letter",
    imageUrl: "/business-letter.svg",
    initialContent: `
    <div data-type="business-letter-cover">
      <h2>YOUR COMPANY</h2>

      <p>123 YOUR STREET</p>
      <p>YOUR CITY, ST 12345</p>
      <p>(123) 456-7890</p>
      <p>MYEMAIL@EXAMPLE.COM</p>

      <p>September 24, 20XX</p>

      <p>Dear Ms. Reader,</p>

      <p>Thank you for your interest in our services.</p>
      <p>We are pleased to provide you with our latest product offerings.</p>
      <p>Our team has extensive experience in business solutions.</p>
      <p>We look forward to discussing this opportunity further.</p>
      <p>Please contact us if you have any questions.</p>

      <p>Sincerely,</p>

      <p>YOUR NAME</p>
    </div>
  `,
  },
  {
    id: "resume",
    label: "Resume",
    imageUrl: "/resume.svg",
    initialContent: `
    <div data-type="resume-template-cover">
      <p>Hello,</p>

      <p>I'm Your Name</p>

      <p>123 YOUR STREET</p>
      <p>YOUR CITY, ST 12345</p>
      <p>TEL: 555.555.5555</p>
      <p>YOU.REPLY@EXAMPLE.COM</p>

      <h2>Skills</h2>

      <p>
        Skills description here. Core competencies and key abilities.
      </p>

      <h2>Experience</h2>

      <p>MONTH 20XX – MONTH 20YY</p>

      <p>
        <strong>Company Name, Location</strong> — Job Title
      </p>

      <ul>
        <li>Key responsibility or achievement</li>
      </ul>

      <h2>Education</h2>

      <p>
        <strong>College Name, Location</strong> — Degree
      </p>

      <h2>Awards</h2>

      <p>Notable achievement or recognition.</p>
    </div>
  `,
  },
  {
    id: "cover-letter",
    label: "Cover Letter",
    imageUrl: "/cover-letter.svg",
    initialContent: `
    <div data-type="cover-letter">
      <h2>Your Name</h2>
      <p>123 Your Street</p>
      <p>Your City, ST 12345</p>
      <p>phone: (555) 555-5555</p>
      <p>email: your.email@example.com</p>

      <p>September 24, 2024</p>

      <p>Hiring Manager</p>
      <p>Company Name</p>
      <p>123 Company Street</p>
      <p>Company City, ST 12345</p>

      <p>Dear Hiring Manager,</p>

      <p>Write your opening paragraph here.</p>
      <p>Describe your experience and qualifications.</p>
      <p>Explain why you are interested in this position.</p>
      <p>Share your relevant skills and achievements.</p>
      <p>Thank the hiring manager for their consideration.</p>

      <p>Sincerely,</p>
      <p>Your Name</p>
    </div>
  `,
  },
  {
    id: "Letter",
    label: "Letter",
    imageUrl: "/letter.svg",
    initialContent: `
    <div data-type="letter">
      <h2>Your Band</h2>

      <p>September 24, 20XX</p>

      <h3>Hello fan,</h3>

      <h4>First, a big thank you!</h4>

      <p>Thanks for being such an amazing supporter of our music.</p>

      <p>We're excited to announce our new album is coming soon.</p>

      <p>You'll be the first to hear our latest singles.</p>

      <p>We're planning something special for our loyal fans.</p>

      <p>Stay tuned for exclusive content and updates.</p>

      <p>Can't wait to see you at our next show.</p>

      <p>Lots of love,</p>

      <p>Your Name</p>
    </div>
  `,
  },
];
