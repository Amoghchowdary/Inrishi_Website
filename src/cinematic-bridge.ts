import { loadPortalStore, portalStoreEventName } from "./lib/portal-store";
import { submitWebsiteInquiry } from "./lib/business-api";
export function initCinematic(){
 const banner=document.getElementById("cinematic-announcement");
 const sync=()=>{const store=loadPortalStore();const c=store.websiteControls;
 if(banner){banner.hidden=!c.announcementEnabled||!c.announcementText;banner.textContent=c.announcementText||"";}
document.querySelectorAll<HTMLElement>("[data-customer-login]").forEach(el=>el.hidden=c.customerLoginVisible===false);
};sync();window.addEventListener(portalStoreEventName(),sync);
 const form=document.querySelector<HTMLFormElement>("#contact-form"), status=document.getElementById("contact-status");
 const submitButton=form?.querySelector<HTMLButtonElement>("button[type=submit]");
 if(submitButton)submitButton.disabled=false;
 form?.addEventListener("submit",async e=>{e.preventDefault();if(!form.reportValidity())return;const button=form.querySelector<HTMLButtonElement>("button[type=submit]");if(!button||button.disabled)return;button.disabled=true;if(status)status.textContent="Sending your enquiry...";const d=new FormData(form);try{const result=await submitWebsiteInquiry({name:String(d.get("name")||""),phone:String(d.get("phone")||""),email:String(d.get("email")||""),requirement:String(d.get("service")||"")+": "+String(d.get("message")||""),source:"V113 cinematic website"});if(!result.ok)throw new Error(result.message||"Enquiry could not be sent.");if(status)status.textContent=result.message||"Your enquiry has been sent.";form.reset();}catch(err){if(status)status.textContent=err instanceof Error?err.message:"Could not send enquiry. Please try again.";}finally{button.disabled=false;}});
}
