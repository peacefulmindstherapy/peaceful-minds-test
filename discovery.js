(()=>{
const form=document.querySelector('form[name="discovery-call"]');
const booking=document.getElementById('booking');
const config=window.PEACEFUL_BOOKING||{};
function https(value){try{const url=new URL(value);return url.protocol==='https:'?url.href:null}catch{return null}}
function calendar(){const url=https(config.url), embed=https(config.embedUrl);if(!url)return;const box=document.getElementById('calendar');box.replaceChildren();if(embed){const frame=document.createElement('iframe');frame.src=embed;frame.title='Available discovery call appointments';frame.referrerPolicy='no-referrer';box.append(frame)}const link=document.createElement('a');link.href=url;link.className='primary';link.textContent='Open booking calendar';link.target='_blank';link.rel='noopener noreferrer';box.append(link)}
if(!form){if(booking)calendar();return}
const button=form.querySelector('button'),error=document.getElementById('error');
form.addEventListener('submit',async e=>{e.preventDefault();error.hidden=true;button.disabled=true;try{if(location.protocol==='file:')throw Error('preview');const res=await fetch('/contact.html',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(form)).toString()});if(!res.ok)throw Error('submission');document.getElementById('details').hidden=true;booking.hidden=false;calendar();document.getElementById('booking-title').focus();booking.scrollIntoView({block:'start'});}catch(err){error.textContent=err.message==='preview'?'Local preview only. Please use the deployed website to submit your enquiry.':'Your enquiry could not be sent. Please try again or contact Sandy directly.';error.hidden=false}finally{button.disabled=false}});
})();
