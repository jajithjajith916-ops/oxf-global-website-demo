const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');

menuButton?.addEventListener('click', () => {
  const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isExpanded));
  menuButton.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
  siteNav?.classList.toggle('is-open', !isExpanded);
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    siteNav.classList.remove('is-open');
  });
});

const filterButtons = document.querySelectorAll('.filter-button');
const fabricCards = document.querySelectorAll('.fabric-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedCategory = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    fabricCards.forEach((card) => {
      card.hidden = selectedCategory !== 'all' && card.dataset.category !== selectedCategory;
    });
  });
});

const fabricDialog=document.querySelector('#fabric-dialog');
const dialogImage=document.querySelector('.dialog-image');
const dialogTitle=document.querySelector('#dialog-title');
const dialogCategory=document.querySelector('.dialog-category');
const dialogClose=document.querySelector('.dialog-close');
function openFabricDetails(card){if(!fabricDialog||!dialogImage||!dialogTitle||!dialogCategory)return;const img=card.querySelector('img');const title=card.querySelector('h3');const category=card.querySelector('.fabric-info > span');if(!img||!title||!category)return;dialogImage.src=img.src;dialogImage.alt=img.alt;dialogTitle.textContent=title.textContent;dialogCategory.textContent=category.textContent;fabricDialog.showModal();}
 fabricCards.forEach(card=>{card.addEventListener('click',()=>openFabricDetails(card));card.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openFabricDetails(card);}});});
dialogClose?.addEventListener('click',()=>fabricDialog?.close());
fabricDialog?.addEventListener('click',event=>{if(event.target===fabricDialog)fabricDialog.close();});

