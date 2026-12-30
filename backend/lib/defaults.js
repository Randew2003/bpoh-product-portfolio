/** Adapted from the authorized portfolio base. Original license and notices retained. */
export const DEFAULT_PROJECT = {
 title:"BPOH", subtitle:"RemoteBPO Hub", eyebrow:"Remote BPO job platform",
 summary:"Discover remote BPO opportunities, build a candidate profile and demonstrate typing skills.",
 overviewHeading:"A focused workspace for remote BPO recruitment.",
 overview:"RemoteBPO Hub is a job platform for remote BPO roles. The candidate preview includes job discovery, profile, typing test, company information and notifications. Employer and platform-admin workflows are documented MVP scope.",
 liveUrl:"https://bpoh-two.vercel.app/",
 facts:[{label:"Product",value:"RemoteBPO Hub"},{label:"Company",value:"Raxwo (Pvt) Ltd"},{label:"Platform",value:"Remote BPO recruitment web application"},{label:"Audience",value:"Candidates and BPO employers"}],
 features:[{title:"Job discovery",description:"Browse and filter demo remote BPO listings."},{title:"Candidate profile",description:"Organize BPO-specific candidate details."},{title:"Typing test",description:"Review typing speed and accuracy."},{title:"Company profiles",description:"Explore company and opportunity information."},{title:"Notifications",description:"Review example updates in the candidate workspace."},{title:"Employer workspace",description:"Documented MVP scope: job posting and applicant management."},{title:"Platform moderation",description:"Documented MVP scope: company verification and content moderation."}],
 technologies:[{name:"Next.js",category:"Frontend"},{name:"React",category:"Frontend"},{name:"TypeScript",category:"Language"},{name:"Node.js",category:"Backend (MVP)"},{name:"Express.js",category:"Backend (MVP)"},{name:"PostgreSQL",category:"Database (MVP)"},{name:"Redis",category:"Cache (MVP)"},{name:"Vercel",category:"Hosting"}],
 responsibilities:["Candidate profile UI","Job discovery interface","Typing assessment preview","Responsive candidate workspace","Testing and deployment"], outcomes:[],
};
export const DEFAULT_SETTINGS = {ownerName:"",contactEmail:"",socialLinks:[],seoTitle:"BPOH — RemoteBPO Hub",seoDescription:"Product portfolio for RemoteBPO Hub, a remote BPO job platform."};
export const DEFAULT_CATEGORY_NAMES = ["Candidate","Employer","Platform Admin"];
export const DEFAULT_CATEGORIES = DEFAULT_CATEGORY_NAMES.map((name,i)=>({id:`default-${i}`,name,slug:name.toLowerCase().replace(/ /g,"-"),displayOrder:i,isVisible:true}));
