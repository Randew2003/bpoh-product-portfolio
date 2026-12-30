/** Adapted from the authorized portfolio base. Original license and notices retained. */
export const BRAND = { name:'RemoteBPO Hub', tagline:'Verified remote BPO opportunities', company:'Raxwo (Pvt) Ltd', logo:'/brand/bpoh-logo.svg', logoLight:'/brand/bpoh-logo-light.svg', icon:'/brand/bpoh-icon.svg', appUrl:'https://bpoh-two.vercel.app/', welcomeUrl:'https://bpoh-two.vercel.app/', whatsapp:'', email:'', phone:'', address:'Sri Lanka' };
export const HERO = { headline:'Remote BPO work you can actually trust.', sub:'Every company is identity and registration checked before a role goes live. See the real language, shift, tools and workspace requirements, then apply with a profile that proves what you can do.' };
export const NAV = [['overview','Overview'],['features','Features'],['customers','Partners'],['videos','Videos'],['pricing','Workspaces'],['feedback','Feedback'],['gallery','Gallery'],['stack','Stack'],['about','About'],['contact','Contact']];
export const STATS = [['👥','3','Platform user roles'],['🛡️','Verified','Employer-focused trust'],['⌨️','2','Typing metrics: WPM & accuracy'],['🌐','Remote','BPO-focused opportunities']];
export const CLIENTS = Array.from({length:8},(_,i)=>({name:`Approved partner ${i+1} — pending`,logo:''}));
const module = (emoji,title,shot,desc,subtopics,steps)=>({emoji,title,shot,desc,subtopics,steps});
export const ROLES = [
 {id:'candidate',emoji:'👤',name:'Candidate',intro:'Explore BPO jobs and build a job-ready candidate profile.',modules:[
 module('🔎','Job Discovery','bpoh-jobs','Browse verified remote BPO opportunities and review the requirements before applying.',['Process type','Language','Shift','Tools & workspace'],['Open job discovery','Choose suitable filters','Review a job description']),
 module('👤','Candidate Profile','bpoh-profile','Create a free profile to show your skills, language proficiency, experience and workspace readiness.',['Languages','Experience','Shift availability','Profile details'],['Open your candidate profile','Enter relevant details','Review your profile']),
 module('⌨️','Typing Assessment','bpoh-typing','Practice typing and review speed and accuracy in the candidate preview.',['Words per minute','Accuracy','Timed assessment'],['Open the typing test','Type the displayed passage','Review your score']),
 module('🏢','Company Profiles','bpoh-company','Explore company information alongside remote opportunities.',['Company information','Open roles'],['Open the company preview','Review company information','Explore relevant jobs']),
 module('🔔','Notifications','bpoh-notifications','Review example updates in the candidate workspace.',['Application updates','Job notifications'],['Open your workspace','Select notifications','Review available updates']),
 ]},
 {id:'employer',emoji:'🏢',name:'Employer',intro:'Planned MVP workspace for BPO recruitment and application management.',modules:[
 module('📋','Job Posting','bpoh-employer-jobs','MVP scope: publish remote BPO vacancies with relevant role requirements.',['Job description','Process type','Language and shift requirements'],['Prepare the job requirements','Create a job listing','Review before publication']),
 module('📨','Application Management','bpoh-applications','MVP scope: review applications and track candidate progress.',['Applicant review','Hiring status','Candidate information'],['Open applications','Review candidate profiles','Update the recruitment status']),
 ]},
 {id:'admin',emoji:'🛡️',name:'Platform Admin',intro:'Planned MVP workspace for verification and moderation.',modules:[
 module('✅','Company Verification','bpoh-verification','MVP scope: review company identity and registration before listing approval.',['Identity review','Registration checks','Verification status'],['Open company records','Review submitted details','Record the verification decision']),
 module('🛡️','Content Moderation','bpoh-moderation','MVP scope: review platform content and moderate inappropriate listings.',['Listing review','Moderation'],['Open moderation workspace','Review flagged content','Record the outcome']),
 ]},
];
export const VIDEOS = [
 {emoji:'🚀',title:'Getting started with RemoteBPO Hub',file:'',youtube:'',steps:['Open the RemoteBPO Hub home page','Create a free profile or sign in','Explore verified remote BPO opportunities']},
 {emoji:'🔎',title:'Finding remote BPO jobs',file:'',youtube:'',steps:['Open job discovery','Filter by relevant role requirements','Review the job details before applying']},
 {emoji:'👤',title:'Building a candidate profile',file:'',youtube:'',steps:['Open your candidate profile','Add skills, experience and availability','Review your profile details']},
 {emoji:'⌨️',title:'Practising the typing assessment',file:'',youtube:'',steps:['Open the typing test','Type the displayed passage','Review typing speed and accuracy']},
];
export const PLANS = [
 {id:'candidate',emoji:'👤',name:'Candidates',lkr:null,usd:null,for:'Job seeker workspace',features:['Job discovery','Candidate profile','Typing test','Company information']},
 {id:'employer',emoji:'🏢',name:'Employers',lkr:null,usd:null,popular:true,for:'Recruitment — MVP scope',features:['Remote BPO job posting','Applicant review','Recruitment status']},
 {id:'admin',emoji:'🛡️',name:'Platform Admin',lkr:null,usd:null,for:'Trust and safety — MVP scope',features:['Company verification','Content moderation','Platform oversight']},
 {id:'guidance',emoji:'🤝',name:'Workspace Guidance',lkr:null,usd:null,for:'Contact for confirmed information',features:['Candidate or employer guidance','Platform information','Workspace selection','Product inquiry']},
];
export const COMPARE = [['Discover jobs',true,false,false,'Guidance'],['Candidate profile',true,false,false,'Guidance'],['Typing assessment',true,false,false,'Guidance'],['Publish job listings',false,'MVP scope',false,'Confirm'],['Review applicants',false,'MVP scope',false,'Confirm'],['Company verification',false,false,'MVP scope','Confirm'],['Official pricing','Free profile','Pending','Pending','Pending']];
export const TESTIMONIALS = [
 {name:'Candidate feedback pending',shop:'Approved feedback required',rating:0,text:'Verified candidate feedback will be published here after approval.'},
 {name:'Employer feedback pending',shop:'Approved feedback required',rating:0,text:'This slot is reserved for authentic employer feedback.'},
 {name:'User story pending',shop:'Approved feedback required',rating:0,text:'Verified platform user feedback will be published here when available.'},
];
export const VOICE_VIDEOS = [
 {name:'Candidate video pending',shop:'Approved video required',file:'',youtube:''},
 {name:'Employer video pending',shop:'Approved video required',file:'',youtube:''},
 {name:'User story video pending',shop:'Approved video required',file:'',youtube:''},
];
export const WHY_US = [
 ['🌐','Remote BPO Focus','A platform focused on remote business process outsourcing opportunities.'],['🔎','Transparent job requirements','See language, shift, tools and workspace requirements before applying.'],['⌨️','Typing Skills','Practice typing and review speed and accuracy.'],['👤','Free candidate profiles','Highlight experience, languages, skills and availability.'],['🏢','Recruitment Workspace','MVP scope includes job posting and application management.'],['🛡️','Human-reviewed employers','The platform is designed around employer identity and registration checks before listings go live.'],['📱','Responsive Experience','Explore the candidate experience on different screen sizes.'],['🤝','Connected Hiring','Bring candidates and remote BPO employers into one focused platform.'],
];
export const GALLERY = [{file:'bpoh-jobs.png',type:'system',label:'Job discovery'},{file:'bpoh-profile.png',type:'system',label:'Candidate profile'},{file:'bpoh-typing.png',type:'system',label:'Typing assessment'},{file:'bpoh-company.png',type:'shop',label:'Company profile'},{file:'bpoh-notifications.png',type:'shop',label:'Notifications'},{file:'bpoh-employer-jobs.png',type:'shop',label:'Job posting — MVP scope'},{file:'bpoh-applications.png',type:'shop',label:'Applications — MVP scope'},{file:'bpoh-verification.png',type:'shop',label:'Company verification — MVP scope'}];
export const APP_SCREEN_SLOTS = [['bpoh-jobs','pc'],['bpoh-jobs','mobile']];
export const STACK = [
 {group:'Frontend',items:[['▲','Next.js 15'],['⚛','React'],['TS','TypeScript'],['◈','Tailwind CSS']]},
 {group:'Backend & data (MVP)',items:[['⬢','Node.js'],['EX','Express.js'],['●','PostgreSQL'],['R','Redis']]},
 {group:'Platform architecture (MVP)',items:[['◆','JWT Auth'],['S','Socket.io'],['Q','BullMQ'],['S3','S3-compatible storage']]},
 {group:'Delivery',items:[['▲','Vercel'],['D','Docker'],['G','GitHub Actions'],['↔','REST API']]},
];
export const RAXWO = { about:'RemoteBPO Hub connects candidates with remote BPO opportunities through a trust-focused marketplace. Its product promise is verified employers, transparent role requirements and skills-based profiles. Built as a Raxwo internship team MVP, the portfolio describes the candidate experience and documented employer and platform-admin scope.', values:[['🎯','Our purpose','Connect remote BPO candidates and employers through relevant opportunities.'],['🛡️','Trust first','Support employer verification and clear role requirements.'],['💡','Candidate experience','Help candidates demonstrate their skills and readiness.']], websites:[{name:'BPOH — Official Application',url:'https://bpoh-two.vercel.app/',images:['bpoh-app-1.png']},{name:'Raxwo (Pvt) Ltd',url:'https://raxwo.lk/',images:['raxwo-1.png']}] };
