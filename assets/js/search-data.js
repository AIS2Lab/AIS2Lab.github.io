// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-team",
          title: "Team",
          description: "PI and current members of the AIS2 Lab",
          section: "Navigation",
          handler: () => {
            window.location.href = "/team/";
          },
        },{id: "nav-alumni",
          title: "Alumni",
          description: "Past members of the AIS2 Lab",
          section: "Navigation",
          handler: () => {
            window.location.href = "/alumni/";
          },
        },{id: "nav-publication",
          title: "Publication",
          description: "Research papers by AIS2 Lab on AI and LLM security, blockchain, and software and systems security, with links to papers and citation details.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publication/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "Courses in data science, artificial intelligence, blockchain, and cybersecurity.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-service",
          title: "Service",
          description: "Professional service to the research community.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/service/";
          },
        },{id: "nav-funding",
          title: "Funding",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/funding/";
          },
        },{id: "dropdown-llm4sec",
              title: "LLM4Sec",
              description: "",
              section: "Dropdown",
              handler: () => {
                window.location.href = "/llm4sec/";
              },
            },{id: "news-pi-joined-lingnan-university-as-a-tenure-track-assistant-professor",
          title: 'PI joined Lingnan University as a tenure-track Assistant Professor.',
          description: "",
          section: "News",},{id: "news-four-papers-accepted-by-ieee-acm-ase-2025",
          title: 'Four papers accepted by IEEE/ACM ASE 2025.',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/news_250926/";
            },},{id: "news-our-lab-page-goes-online-sparkles-sparkles",
          title: 'Our lab page goes online! :sparkles: :sparkles:',
          description: "",
          section: "News",},{id: "news-prof-daoyuan-wu-to-direct-lingnan-39-s-doctor-of-industrial-innovation-studies-programme",
          title: 'Prof. Daoyuan Wu to direct Lingnan&amp;#39;s Doctor of Industrial Innovation Studies programme',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/news_261207/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%61%6F%79%75%61%6E%77%75@%6C%6E.%65%64%75.%68%6B", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/AIS2Lab", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=WtO-bN8AAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/daoyuan", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/MagkDao", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
