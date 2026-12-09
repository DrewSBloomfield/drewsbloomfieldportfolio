const films={
'film-07':{"title":"'Pitch Perfect' Recreation","role":"Editor","id":"QIbOkLLEW4s","description":"A recreation of a scene from Pitch Perfect, made as an editing exercise. Using the provided footage, I developed my own interpretation of the scene through editing choices, pacing, and the selection of shots."},
'film-08':{"title":"NAMELESS BRAND H20","role":"Director, Producer, and Editor","id":"bsg00_u29P0","description":"This was one of my earliest film projects. It is a short parody commercial that satirizes misleading branding and advertising practices. It also pokes fun at America\'s unhealthy food culture and the absurdity surrounding it. Working with a small crew of three others, I filmed the commercial over the course of approximately three hours one evening and spent the following afternoon editing. Despite its short production schedule, it was a total hit!"},
  'film-03':{title:"The Life Story of Linda Bloomfield",role:'Camera / Editor',id:'mn4BChB8EQo',description:"A personal life story documentary that I filmed and edited to preserve Linda Bloomfield’s memories and experiences for future generations. The project was intended to give her personal recollections a lasting place in the family’s history."},
  'film-04':{title:"The Life Story of Joanne Gruber",role:'Camera / Editor',id:'Dypy-ET0DJU',description:"I filmed and edited this documentary to capture Joanne Gruber’s life story and preserve a record of her personal experiences. My goal was to create a meaningful record that could be revisited and shared over time."},
  'film-05':{title:"The Life Story of Mary Shaffer",role:'Camera / Editor',id:'u36aahTYdBo',description:"A documentary portrait of Mary Shaffer, filmed and edited by me to preserve her life story and memories. The project reflects my interest in using filmmaking to document personal histories."},
  'film-06':{title:"The Life Story of Roger Bloomfield",role:'Camera / Editor',id:'E_ti3zQid24',description:"I filmed and edited Roger Bloomfield’s life story to create a lasting record of his memories and experiences. Through this project, I wanted to preserve his perspective for generations to come."},
  pages:{title:'Pages',role:'Director / Editor',id:'ia1pxspCJ8E',description:'A film made for my older sister’s wedding, set to a song written by my dad. The goal was to create something emotional and tearjerking.'},
  'data-op':{title:'DATA OP',role:'Director / Writer',id:'oAjmPuEGb8M',description:'DATA OP was the first short film I both wrote and directed and the third I had ever worked on. Like my previous projects, it was produced within a relatively short period of time. We had only three scheduled days of filming, one of which did not go according to plan. Despite this setback, we managed to complete the production thanks to the capabilities and dedication of our cast and crew. We were forced to improvise on several occasions, and the film arguably benefited from these unexpected changes. The story revolves around a rogue investigator in an intentionally ambiguous setting who finds himself entangled in a conspiracy of some kind.'},
  'pineapple-incident':{title:'The Pineapple Incident',role:'Editor / Actor for John',id:'WtntfiZmZZ4',description:'\'The Pineapple Incident\' is a satirical short, written by the Actor for Maria and Directed by a classmate, and edited by me, as a project for our Audio for Digital Film class. It is a play on old fashioned Hollywood films and the absurdity of discussions about pizza.'}
};
const dialog=document.getElementById('film-dialog');
const player=document.getElementById('dialog-player');
const closeButton=document.getElementById('close-dialog');
let returnFocus=null;
document.querySelectorAll('[data-film]').forEach(button=>{
  button.addEventListener('click',()=>{
    const film=films[button.dataset.film];
    if(!film)return;
    returnFocus=button;
    const card=button.closest('article');
    const title=card?.querySelector('h3')?.textContent.trim() || film.title;
    const role=card?.querySelector('.film-title-line span, .archive-info .eyebrow')?.textContent.trim().replace(/^\d+\s*\/\s*/, '') || film.role;
    const description=card?.querySelector('.film-caption p, .film-pending, .archive-info p')?.textContent.trim() || film.description;
    document.getElementById('dialog-title').textContent=title;
    const roleNode=document.getElementById('dialog-role');
    roleNode.textContent=role;
    roleNode.hidden=/^(FILM PROJECT|Credits to be added)$/i.test(role);
    const descriptionNode=document.getElementById('dialog-description');
    descriptionNode.textContent=description;

    descriptionNode.hidden=/^(Project description|Project synopsis)/i.test(description) && /placeholder|to be (added|supplied)/i.test(description);
    const link=document.getElementById('dialog-link');
    link.href='https://youtu.be/'+film.id;
    player.title=title+' video';
    player.src='https://www.youtube-nocookie.com/embed/'+film.id+'?autoplay=1&rel=0';
    dialog.showModal();
    closeButton.focus();
  });
});
function closeFilm(){dialog.close()}
closeButton.addEventListener('click',closeFilm);
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeFilm();
});
dialog.addEventListener('close',()=>{
  player.removeAttribute('src');
  if(returnFocus){returnFocus.focus();returnFocus=null;}
});
document.getElementById('copyright-year').textContent=new Date().getFullYear();

/* Muted hover playback with the original 3% enlargement and page dimming. */
const hoverFilms=document.querySelectorAll('.hover-film');
const hoverCapable=window.matchMedia('(hover:hover) and (pointer:fine)');
function stopHoverPreview(button){
  const iframe=button.querySelector('.hover-preview');
  button.classList.remove('is-previewing','is-focused');
  if(iframe)iframe.removeAttribute('src');
  if(!document.querySelector('.hover-film.is-focused'))document.body.classList.remove('film-focus-active');
}
hoverFilms.forEach(button=>{
  const iframe=button.querySelector('.hover-preview');
  const film=films[button.dataset.film];
  if(!iframe||!film)return;
  button.addEventListener('pointerenter',event=>{
    if(!hoverCapable.matches||event.pointerType==='touch'||dialog.open)return;
    button.classList.add('is-focused','is-previewing');
    document.body.classList.add('film-focus-active');
    iframe.src='https://www.youtube-nocookie.com/embed/'+film.id+'?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist='+film.id;
  });
  button.addEventListener('pointerleave',()=>stopHoverPreview(button));
  button.addEventListener('click',()=>stopHoverPreview(button));
});
dialog.addEventListener('close',()=>hoverFilms.forEach(stopHoverPreview));

/* Scroll-snap testimonial carousel, usable by touch, mouse and keyboard. */
const testimonialTrack=document.getElementById('testimonials-track');
const testimonialCards=[...testimonialTrack.querySelectorAll('.testimonial-card')];
const testimonialPosition=document.getElementById('testimonial-position');
function testimonialStep(direction){
  const trackLeft=testimonialTrack.getBoundingClientRect().left;
  const current=testimonialCards.reduce((best,card,i)=>Math.abs(card.getBoundingClientRect().left-trackLeft)<Math.abs(testimonialCards[best].getBoundingClientRect().left-trackLeft)?i:best,0);
  const next=Math.max(0,Math.min(testimonialCards.length-1,current+direction));
  testimonialCards[next].scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest',inline:'start'});
}
document.getElementById('testimonial-prev').addEventListener('click',()=>testimonialStep(-1));
document.getElementById('testimonial-next').addEventListener('click',()=>testimonialStep(1));
testimonialTrack.addEventListener('scroll',()=>{
  const index=testimonialCards.reduce((best,card,i)=>Math.abs(card.getBoundingClientRect().left-testimonialTrack.getBoundingClientRect().left)<Math.abs(testimonialCards[best].getBoundingClientRect().left-testimonialTrack.getBoundingClientRect().left)?i:best,0);
  testimonialPosition.textContent=(index+1)+' / '+testimonialCards.length;
},{passive:true});
