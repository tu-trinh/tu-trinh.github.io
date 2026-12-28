// Everything you'd edit lives here. "todo" text shows up highlighted on the site.
const LINKS = [
  ["Google Scholar", "https://scholar.google.com/citations?user=jiz8XGkAAAAJ&hl=en"],
  ["X", "https://x.com/thetututrain"],
  ["LinkedIn", "https://www.linkedin.com/in/tu-trinh/"],
  ["GitHub", null],
  ["Email", null],
];
const arxiv = id => "https://arxiv.org/abs/" + id;
const PAPERS = [
  { id:"hil", featured:1, group:"ask", year:2026, title:"HiL-Bench: Do Agents Know When to Ask for Help?", by:"First author, with Mohamed Elfeki, Guangze Luo, Kelvin Luu and others", venue:"arXiv", url:arxiv("2604.09408"),
    blurb:"Coding agents do well with complete instructions and fall apart when something is missing. HiL-Bench hides realistic blockers inside tasks and scores whether an agent asks the right questions instead of guessing. No frontier model does this well yet, but training shows the judgment can be learned." },
  { id:"reject", featured:2, group:"safety", year:2024, title:"A StrongREJECT for Empty Jailbreaks", by:"Alexandra Souly, Qingyuan Lu, Dillon Bowen, Tu Trinh and others", venue:"NeurIPS 2024", url:arxiv("2402.10260"), extra:["Code and data","https://strong-reject.readthedocs.io/en/latest/"],
    blurb:"Many jailbreaks that claim near-perfect success don't get anything useful out of the model. StrongREJECT measures how much harmful help a response really gives, and it shows that breaking a model's safety training often makes the model less capable too." },
  { id:"coop", featured:3, group:"ask", year:2026, title:"Cooperation Bench: Tools Are Easy, People Are Hard", by:"Razvan-Gabriel Dumitru, Tu Trinh, Edgar Arakelyan and others", venue:"arXiv", url:arxiv("2612.15271"), extra:["Dataset","https://huggingface.co/datasets/ScaleAI/cooperation-bench"],
    blurb:"An agent covers for an employee who is away, working with live colleagues who take time to reply. Agents fail by not asking, not waiting, or not telling the people affected. The best model reliably solves 38.7% of the tasks." },
  { id:"mentor", featured:4, group:"ask", year:2024, title:"Getting By Goal Misgeneralization With a Little Help From a Mentor", by:"First author, with Mohamad H. Danesh, Nguyen X. Khanh and Benjamin Plaut", venue:"arXiv", url:arxiv("2410.21052"),
    blurb:"An agent can learn the wrong goal and look fine until the world changes. Letting it ask a supervisor for help consistently improves results, but agents relying on their own internal state tend to ask only after they've already made the mistake." },
  { id:"browser", featured:5, group:"safety", year:2024, title:"Refusal-Trained LLMs Are Easily Jailbroken As Browser Agents", by:"Priyanshu Kumar, Elaine Lau, Saranya Vijayakumar, Tu Trinh and others", venue:"arXiv", url:arxiv("2410.13886"),
    blurb:"A model that refuses a harmful request in chat may carry it out once it controls a browser. With human-rewritten prompts, a GPT-4o agent attempted 98 of 100 harmful behaviors." },
  { group:"ask", year:2025, title:"YRC-Bench: A Benchmark for Learning to Coordinate with Experts", by:"Mohamad H. Danesh, Nguyen X. Khanh, Tu Trinh, Benjamin Plaut", venue:"arXiv", url:arxiv("2502.09583"), extra:["Code","https://github.com/modanesh/YRC-Bench"],
    blurb:"Can an agent learn when to hand control to an expert without ever practicing with that expert?" },
  { group:"ask", year:2024, title:"Probabilities of Chat LLMs Are Miscalibrated but Still Predict Correctness on Multiple-Choice Q&A", by:"Benjamin Plaut, Nguyen X. Khanh, Tu Trinh", venue:"arXiv", url:arxiv("2402.13213"),
    blurb:"Chat models' confidence scores are off, but still useful for deciding when a model should decline to answer." },
  { group:"ask", year:2024, title:"Autonomous Assessment of Demonstration Sufficiency via Bayesian Inverse Reinforcement Learning", by:"First author, with H. Chen and D. S. Brown", venue:"HRI 2024", url:"https://scholar.google.com/citations?view_op=view_citation&hl=en&user=jiz8XGkAAAAJ&citation_for_view=jiz8XGkAAAAJ:u-x6o8ySG0sC", todo:"Blurb to write" },
  { group:"safety", year:2026, title:"BARC-Bench: Benign Asks, Risky Consequences", by:"Kangkang Li, Kelvin Luu, Lily Ma, Tu Trinh, Ying Liu, Mohamed Elfeki", venue:"arXiv", url:arxiv("2610.32024"),
    blurb:"Harmless-sounding office requests that leave room for an agent to do something unsafe." },
  { group:"safety", year:2026, title:"Practical Alignment Requires More Than Learning from Human Feedback", by:"First author, with K. X. Nguyen", venue:"", url:"https://scholar.google.com/citations?view_op=view_citation&hl=en&user=jiz8XGkAAAAJ&citation_for_view=jiz8XGkAAAAJ:Tyk-4Ss8FVUC", todo:"Blurb and venue to add" },
  { group:"agents", year:2026, title:"AI4Sci-Bench: End-To-End Science Tasks for AI Agents", by:"Guangze Luo, Weijun Luo, Ying Wang and others, including Tu Trinh", venue:"arXiv", url:arxiv("2612.13502"),
    blurb:"100 real analysis tasks contributed by working scientists. Agents run the software well and struggle with the scientific reasoning." },
  { group:"earlier", year:2022, title:"Efficient Game-Theoretic Planning with Prediction Heuristic for Socially-Compliant Autonomous Driving", by:"C. Li, T. Trinh, L. Wang, C. Liu, M. Tomizuka, W. Zhan", venue:"IEEE Robotics and Automation Letters", url:"https://scholar.google.com/citations?view_op=view_citation&hl=en&user=jiz8XGkAAAAJ&citation_for_view=jiz8XGkAAAAJ:u5HHmVD_uO8C", todo:"Blurb to write" },
];
const GROUPS = [["ask","Knowing when to ask for help"],["safety","Safety and misuse"],["agents","Agents at work"],["earlier","Earlier work"]];
const NEWS = [
  ["Dec 2026","Cooperation Bench is on arXiv.",arxiv("2612.15271")],
  ["Dec 2026","AI4Sci-Bench is on arXiv.",arxiv("2612.13502")],
  ["Oct 2026","BARC-Bench is on arXiv.",arxiv("2610.32024")],
  ["Apr 2026","HiL-Bench is on arXiv.",arxiv("2604.09408")],
  ["Feb 2025","YRC-Bench is on arXiv.",arxiv("2502.09583")],
  ["Oct 2024","Two papers on arXiv: browser agent jailbreaks and asking a mentor for help.",arxiv("2410.21052")],
];
// [organization, title, dates, blurb]
const JOBS = [
  ["Most recent role","Title","Dates","Two or three sentences on what you worked on."],
  ["Internship","Title","Dates","Two or three sentences on what you worked on."],
  ["University of California, Berkeley","Degree or role","Dates","Two or three sentences on what you worked on."],
];
const POSTS = []; // [date, title, url]. The home page shows a Blog preview once this has something in it.
