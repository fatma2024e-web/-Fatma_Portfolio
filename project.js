const { createApp, ref, onMounted } = Vue;
createApp({
  setup(){
    const projects = ref([
      {
        title: 'BR Architects Website',
        short: 'Responsive landing page for an architecture company.',
        long: 'A clean, responsive landing page with semantic HTML and smooth transitions.',
        tech: ['HTML','CSS','JavaScript'],
        image: 'https://sdg-migration-met.s3.amazonaws.com/wp-content/uploads/2021/07/12214859/fcb3017277abca0e7b5bfcf8db0b5b54-199.jpg',
        live: 'https://br-architects-site.netlify.app/',
        repo: 'https://fatma2024e-web.github.io/Br-architects/'
      },
      {
        title: 'To-Do App (Vue.js)',
        short: 'To-do list app with local storage and filter tags.',
        long: 'A Vue 3 SPA persisting tasks to localStorage with simple animations.',
        tech: ['Vue 3','LocalStorage'],
        image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
        live: 'https://elegant-crud-manager-site.netlify.app/',
        repo: 'https://fatma2024e-web.github.io/Elegant-CRUD-Manager/'
      }
    ]);

    const skills = ref([
      'HTML & CSS3',
      'JavaScript',
      'Vue.js',
      'PHP',
      'MySQL',
      'Laravel Framework',
      'Git',
      'Responsive Design'
    ]);

    const email = ref('fatma2024e@gmail.com');
    const github = ref('https://github.com/fatma2024e-web');
    const linkedIn = ref('https://www.linkedin.com');
    const libraryRepo = ref('https://github.com/fatma2024e-web/TetoHaven-Library.git');

    const active = ref(null);
    const form = ref({ name:'', email:'', msg:'' });

    function open(p){ active.value = p }
    function close(){ active.value = null }
    function sendMessage(){ alert('Thanks! Message received (simulation).'); form.value = { name:'', email:'', msg:'' }; }
    function showGuide(){ alert('Deployment tips:\n1) Add index.html at repository root or configure build.\n2) Use Netlify or GitHub Pages for demo.\n3) Add README and cover image.'); }

    onMounted(()=>{
      // simple reveal
      document.querySelectorAll('.reveal').forEach(el=>{
        const io = new IntersectionObserver(entries=>{ entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); }); },{threshold:0.12});
        io.observe(el);
      });
    });

    return { projects, skills, email, github, linkedIn, libraryRepo, active, open, close, form, sendMessage, showGuide };
  }
}).mount('#app');
