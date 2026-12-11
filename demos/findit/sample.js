let nextId = 4;
const when = new Date().toISOString();
let reports = [
  {id:1, title:'Blue campus ID holder', status:'FOUND', category:'ID', location:'Library entrance', description:'Blue holder on a red lanyard. Left at the library desk.', ref_code:'ID24'},
  {id:2, title:'USB-C charger', status:'LOST', category:'ELEC', location:'Computer laboratory', description:'White laptop charger left after class.', ref_code:'US18'},
  {id:3, title:'Keys on a green ring', status:'FOUND', category:'KEY', location:'Student center', description:'Two keys on a green key ring.', ref_code:'KY07'}
].map(r=>({...r, created_by:0, created_at:when, contact:'Sample campus desk'}));
export function listReports(){return reports.slice();}
export function addReport(report){
  const id=nextId++;
  reports=[{...report,id,ref_code:'EX'+String(id).padStart(2,'0'),created_at:new Date().toISOString(),created_by:1},...reports];
}
export function removeReport(id){reports=reports.filter(r=>r.id!==id || r.created_by!==1);}

