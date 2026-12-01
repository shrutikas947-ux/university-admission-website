const menuToggle=document.getElementById("menuToggle");
const mainNav=document.getElementById("mainNav");
if(menuToggle&&mainNav){menuToggle.addEventListener("click",()=>{const open=mainNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});mainNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{mainNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));}

function supabaseReady(){return window.supabase&&window.SUPABASE_URL&&window.SUPABASE_ANON_KEY&&!window.SUPABASE_URL.includes("PASTE_")&&!window.SUPABASE_ANON_KEY.includes("PASTE_");}
async function loadEvents(){
 const target=document.getElementById("eventsList");if(!target)return;
 if(!supabaseReady()){target.innerHTML='<div class="empty-events">Event updates will appear here after the website administrator connects the shared events database. The admin page includes setup instructions.</div>';return;}
 try{
  const client=window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY);
  const {data,error}=await client.from("events").select("id,title,description,event_date,location,category").eq("published",true).order("event_date",{ascending:true}).limit(6);
  if(error)throw error;
  if(!data||!data.length){target.innerHTML='<div class="empty-events">No upcoming events have been announced yet. Please check back soon.</div>';return;}
  target.innerHTML=data.map(e=>{const d=e.event_date?new Date(e.event_date+"T00:00:00"):null;const date=d&&!isNaN(d)?d.toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"Date to be announced";return `<article class="event-card"><div class="event-date">${escapeHTML((e.category||"CAMPUS UPDATE").toUpperCase())} · ${date}</div><h3>${escapeHTML(e.title)}</h3><p>${escapeHTML(e.description||"More details will be shared soon.")}</p><div class="event-meta">⌖ ${escapeHTML(e.location||"University Campus")}</div></article>`}).join("");
 }catch(err){target.innerHTML='<div class="empty-events">Events could not be loaded right now. Please try again later.</div>';console.error(err);}
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
loadEvents();

const inquiry=document.getElementById("inquiryForm");
if(inquiry){inquiry.addEventListener("submit",e=>{e.preventDefault();if(!inquiry.reportValidity())return;const f=new FormData(inquiry);const subject=encodeURIComponent("University admission enquiry - "+f.get("name"));const body=encodeURIComponent("Name: "+f.get("name")+"\nEmail: "+f.get("email")+"\nPhone: "+f.get("phone")+"\nProgramme: "+f.get("course")+"\nMessage: "+f.get("message"));document.getElementById("formStatus").textContent="Your email app should open with the enquiry details. Please send the email to complete submission.";window.location.href="mailto:admissions@knowledgeira.edu?subject="+subject+"&body="+body;});}
