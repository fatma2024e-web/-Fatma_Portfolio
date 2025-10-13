 const { createApp, ref, onMounted } = Vue;
    createApp({
      setup() {
        const projects = ref([
          {
            title: 'BR Architects Website',
            short: 'Responsive landing page for an architecture company.',
            long: 'A clean, responsive landing page with semantic HTML, modern CSS and smooth transitions for an elegant feel.',
            tech: ['HTML', 'CSS', 'JavaScript'],
            image: 'https://sdg-migration-met.s3.amazonaws.com/wp-content/uploads/2021/07/12214859/fcb3017277abca0e7b5bfcf8db0b5b54-199.jpg',
            live: 'https://br-architects-site.netlify.app/',
            repo: 'https://fatma2024e-web.github.io/Br-architects/'
          },
          {
            title: 'To-Do App (Vue.js)',
            short: 'To-do list app with local storage and filter tags.',
            long: 'A small SPA built with Vue 3 that persists tasks in localStorage, includes tags, and basic animations for a smooth user experience.',
            tech: ['Vue 3', 'LocalStorage'],
            image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop',
            live: 'https://elegant-crud-manager-site.netlify.app/',
            repo: 'https://fatma2024e-web.github.io/Elegant-CRUD-Manager/'
          }
        ]);

        const skills = ref(['HTML5','CSS','JavaScript','Vue 3','Git','Responsive Design','TailwindCSS']);
        const email = ref('ebrahemfatma282@email.com');
        const github = ref('https://github.com/fatma2024e-web');
        const active = ref(null);

        function open(p){ active.value = p }
        function close(){ active.value = null }

        function revealAll() {
          document.querySelectorAll('.reveal').forEach(el => {
            el.classList.add('opacity-0','translate-y-4');
            const io = new IntersectionObserver(entries => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  entry.target.classList.remove('opacity-0','translate-y-4');
                  entry.target.classList.add('opacity-100','translate-y-0','transition','duration-700','ease-out');
                  io.unobserve(entry.target);
                }
              });
            }, { threshold: 0.12 });
            io.observe(el);
          });
        }

        onMounted(()=> revealAll());
        return { projects, skills, email, github, active, open, close };
      }
    }).mount('#app');