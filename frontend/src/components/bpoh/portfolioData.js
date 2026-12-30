/** Adapted from the authorized portfolio base. Original license and notices retained. */
export const BRAND = { name:'BPOH', tagline:'RemoteBPO Hub', company:'Raxwo (Pvt) Ltd', logo:'/brand/bpoh-logo.svg', logoLight:'/brand/bpoh-logo-light.svg', icon:'/brand/bpoh-icon.svg', appUrl:'https://bpoh-two.vercel.app/', welcomeUrl:'https://bpoh-two.vercel.app/', whatsapp:'', email:'', phone:'', address:'Sri Lanka' };
export const HERO = { headline:'Remote talent. Real opportunities.', sub:'Discover remote BPO roles, build a job-ready profile, demonstrate your typing skills, and connect with companies through one focused hiring platform.' };
export const NAV = [['overview','Overview'],['features','Features'],['customers','Partners'],['videos','Videos'],['pricing','Workspaces'],['feedback','Feedback'],['gallery','Gallery'],['stack','Stack'],['about','About'],['contact','Contact']];
export const STATS = [['👥','3','Platform user roles'],['💼','4','Demo job process types'],['⌨️','2','Typing metrics: WPM & accuracy'],['🌐','Remote','BPO-focused platform']];
export const CLIENTS = [];
const module = (emoji,title,shot,desc,subtopics,steps)=>({emoji,title,shot,desc,subtopics,steps});
export const ROLES = [
 {id:'candidate',emoji:'👤',name:'Candidate',intro:'Explore BPO jobs and build a job-ready candidate profile.',modules:[
 module('🔎','Job Discovery','bpoh-jobs','Browse remote BPO opportunities and narrow results by relevant job criteria.',['Job search','Process type','Language','Shift'],['Open job discovery','Choose suitable filters','Review a job description']),
 module('👤','Candidate Profile','bpoh-profile','Present your skills, experience and BPO-specific preferences.',['Languages','Experience','Shift availability','Profile details'],['Open your candidate profile','Enter relevant details','Review your profile']),
 module('⌨️','Typing Assessment','bpoh-typing','Practice typing and review speed and accuracy in the candidate preview.',['Words per minute','Accuracy','Timed assessment'],['Open the typing test','Type the displayed passage','Review your score']),
 module('🏢','Company Profiles','bpoh-company','Explore company information alongside remote opportunities.',['Company information','Open roles'],['Open the company preview','Review company information','Explore relevant jobs']),
 module('🔔','Notifications','bpoh-notifications','Review example updates in the candidate workspace.',['Application updates','Job notifications'],['Open your workspace','Select notifications','Review available updates']),
 ]},
 {id:'employer',emoji:'🏢',name:'Employer',intro:'Planned MVP workspace for BPO recruitment and application management.',modules:[
 module('📋','Job Posting','bpoh-employer-jobs','MVP scope: publish remote BPO vacancies with relevant role requirements.',['Job description','Process type','Language and shift requirements'],['Prepare the job requirements','Create a job listing','Review before publication']),
 module('📨','Application Management','bpoh-applications','MVP scope: review applications and track candidate progress.',['Applicant review','Hiring status','Candidate information'],['Open applications','Review candidate profiles','Update the recruitment status']),
 ]},
 {id:'admin',emoji:'🛡️',name:'Platform Admin',intro:'Planned MVP workspace for verification and moderation.',modules:[
 module('✅','Company Verification','bpoh-verification','MVP scope: review company details before verification.',['Company review','Verification status'],['Open company records','Review submitted details','Record the verification decision']),
 module('🛡️','Content Moderation','bpoh-moderation','MVP scope: review platform content and moderate inappropriate listings.',['Listing review','Moderation'],['Open moderation workspace','Review flagged content','Record the outcome']),
 ]},
];
export const VIDEOS = [];
export const PLANS = [
 {id:'candidate',emoji:'👤',name:'Candidates',lkr:null,usd:null,for:'Job seeker workspace',features:['Job discovery','Candidate profile','Typing test','Company information']},
 {id:'employer',emoji:'🏢',name:'Employers',lkr:null,usd:null,for:'Recruitment — MVP scope',features:['Remote BPO job posting','Applicant review','Recruitment status']},
 {id:'admin',emoji:'🛡️',name:'Platform Admin',lkr:null,usd:null,for:'Trust and safety — MVP scope',features:['Company verification','Content moderation','Platform oversight']},
];
export const COMPARE = [['Discover jobs',true,false,false],['Candidate profile',true,false,false],['Typing assessment',true,false,false],['Publish job listings',false,'MVP scope',false],['Review applicants',false,'MVP scope',false],['Company verification',false,false,'MVP scope']];
export const TESTIMONIALS = [];
export const VOICE_VIDEOS = [];
export const WHY_US = [
 ['🌐','Remote BPO Focus','A platform focused on remote business process outsourcing opportunities.'],['🔎','Relevant Job Filters','Explore roles by process type, language, shifts and other job criteria.'],['⌨️','Typing Skills','Practice typing and review speed and accuracy.'],['👤','BPO-Aware Profiles','Highlight experience, languages and availability.'],['🏢','Recruitment Workspace','MVP scope includes job posting and application management.'],['🛡️','Trust and Moderation','MVP scope includes company verification and moderation.'],['📱','Responsive Experience','Explore the candidate experience on different screen sizes.'],['🤝','Connected Hiring','Bring candidates and remote BPO employers into one focused platform.'],
];
export const GALLERY = [{file:'bpoh-jobs.png',type:'system',label:'Job discovery'},{file:'bpoh-profile.png',type:'system',label:'Candidate profile'},{file:'bpoh-typing.png',type:'system',label:'Typing assessment'},{file:'bpoh-company.png',type:'shop',label:'Company profile'},{file:'bpoh-notifications.png',type:'shop',label:'Notifications'}];
export const APP_SCREEN_SLOTS = [['bpoh-jobs','pc'],['bpoh-jobs','mobile']];
export const STACK = [
 {group:'Frontend',items:[['▲','Next.js 15'],['⚛','React'],['TS','TypeScript'],['◈','Tailwind CSS']]},
 {group:'Backend & data (MVP)',items:[['⬢','Node.js'],['EX','Express.js'],['●','PostgreSQL'],['R','Redis']]},
 {group:'Platform architecture (MVP)',items:[['◆','JWT Auth'],['S','Socket.io'],['Q','BullMQ'],['S3','S3-compatible storage']]},
 {group:'Delivery',items:[['▲','Vercel'],['D','Docker'],['G','GitHub Actions'],['↔','REST API']]},
];
export const RAXWO = { about:'RemoteBPO Hub is a remote BPO-focused job platform developed as a Raxwo internship team MVP. The candidate preview demonstrates job discovery, profile, typing assessment, company profiles and notifications. Employer and platform-admin capabilities are part of the documented MVP scope.', values:[['🎯','Product Purpose','Connect remote BPO candidates and employers.'],['👀','Product Direction','Make BPO recruitment easier to navigate.'],['💡','Product Focus','Relevant opportunities and BPO-aware candidate experience.']], websites:[{name:'BPOH — Official Application',url:'https://bpoh-two.vercel.app/',images:['bpoh-app-1.png']},{name:'Raxwo (Pvt) Ltd',url:'https://raxwo.lk/',images:['raxwo-1.png']}] };
