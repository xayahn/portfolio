const courses=[
  {id:1,title:'Web Development Studio',description:'Build a small website and test it on a phone.',instructor_name:'Sample instructor',lessons:[{id:11,title:'Design a responsive page',content:'Start with a single column for small screens. Add columns when the content has enough room.',attachments:[]}],projects:[{id:101,title:'Portfolio layout',instructions:'Sketch a mobile layout and explain one navigation decision.',deadline:'2027-03-30'}],announcements:[{id:31,title:'Studio materials',content:'The first lesson and assignment are ready.'}],quizzes:[]},
  {id:2,title:'Database Fundamentals',description:'Organize data into tables and connect related records.',instructor_name:'Sample instructor',lessons:[{id:21,title:'Primary and foreign keys',content:'Use a primary key for each record and a foreign key to refer to a related record.',attachments:[]}],projects:[],announcements:[],quizzes:[]}
];
let enrollments=[{student:1,course:1}];
let submissions=[];
let notifications=[{id:1,title:'Welcome to the course',message:'Your sample workspace is ready.',is_read:false}];
export const student={id:1,username:'Portfolio visitor',is_staff:false};
export default {
  async get(path){
    const course=courses.find(c=>path==='/courses/'+c.id+'/');
    if(course) return {data:course};
    const lists={'/courses/':courses,'/enrollments/':enrollments,'/notifications/':notifications,'/submissions/':submissions};
    if(!(path in lists)) throw Error('This action is unavailable in the student demo.');
    return {data:[...lists[path]]};
  },
  async post(path,data){
    if(path==='/enrollments/') { if(!enrollments.some(e=>e.course===data.course)) enrollments.push({student:1,course:data.course}); }
    else if(path==='/submissions/') {submissions.push({id:submissions.length+1,student_name:data.get('student_name') || 'Portfolio visitor',project:Number(data.get('project')),grade:null});}
    else if(path==='/notifications/1/mark_read/') notifications=notifications.map(n=>({...n,is_read:true}));
    else throw Error('This action is unavailable in the student demo.');
    return {data:{},status:201};
  }
};
