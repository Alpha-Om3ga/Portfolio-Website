document.addEventListener("DOMContentLoaded", () => {

  /* =====================================
     Particles.js Background
  ====================================== */
  if (document.getElementById("particles-js")) {
    particlesJS("particles-js", {
      particles: {
        number: { value: 100 },
        color: { value: "#00e0ff" },
        shape: { type: "circle" },
        opacity: { value: 0.5 },
        size: { value: 3 },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#00e0ff",
          opacity: 0.4,
          width: 1
        },
        move: { enable: true, speed: 2, out_mode: "bounce" }
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: { enable: true, mode: "repulse" },
          onclick: { enable: true, mode: "push" },
          resize: true
        },
        modes: { repulse: { distance: 100, duration: 0.4 }, push: { particles_nb: 4 } }
      },
      retina_detect: true
    });
  }

  /* =====================================
     Resume Download Dropdown
  ====================================== */
  const downloadDropdown = document.querySelector('.download-resume-dropdown');
  const downloadBtn = downloadDropdown.querySelector('.download-btn');

  downloadBtn.addEventListener('click', function(e) {
    e.stopPropagation(); // Prevent closing immediately
    downloadDropdown.classList.toggle('show');
  });

  // Close dropdown if clicking outside
  document.addEventListener('click', function() {
    downloadDropdown.classList.remove('show');
  });

  /* =====================================
     Navigation Active Link Highlight
  ====================================== */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("header nav a[href^='#']");

  function updateActiveNav() {
    let current = "home"; // default section
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  window.addEventListener("beforeunload", () => window.scrollTo(0, 0));
  window.scrollTo(0, 0);
  updateActiveNav();

  /* =====================================
     GitHub Projects Fetch + Modal
  ====================================== */
  const username = "Alpha-Om3ga";

  async function fetchRepoTopics(owner, repo) {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/topics`, {
      headers: { Accept: "application/vnd.github.mercy-preview+json" }
    });
    const data = await res.json();
    return data.names || [];
  }

  async function fetchRepoContents(owner, repo, path = "") {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`);
    const data = await res.json();
    return Array.isArray(data)
      ? data.map(item => ({ name: item.name, type: item.type, path: item.path }))
      : [];
  }

  async function fetchRepoThumbnail(owner, repo) {
    const baseUrl = `https://raw.githubusercontent.com/${owner}/${repo}/main/Diagrams/Network_Topology`;
    const extensions = [".jpg", ".png"];
    for (const ext of extensions) {
      const url = baseUrl + ext;
      try {
        const res = await fetch(url, { method: "HEAD" });
        if (res.ok) return url;
      } catch (e) {
        console.warn("Thumbnail check failed for", url);
      }
    }
    return null;
  }

  async function loadRepos() {
    try {
      const res = await fetch(`https://api.github.com/users/${username}/repos?sort=created&direction=desc&per_page=5`);
      const repos = await res.json();
      const list = document.getElementById("project-list");
      list.innerHTML = "";

      repos.forEach(repo => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
          <h3>${repo.name}</h3>
          <p>${repo.description || "No description available."}</p>
        `;

        card.addEventListener("click", async () => {
          const topics = await fetchRepoTopics(username, repo.name);
          const contents = await fetchRepoContents(username, repo.name);
          const thumbnail = await fetchRepoThumbnail(username, repo.name);

          const filesList = contents.map(item => `<li>${item.type}: ${item.name}</li>`).join("");
          const thumbnailHtml = thumbnail ? `<img src="${thumbnail}" alt="Network Topology" style="max-width:100%; margin:15px 0; border-radius:8px;" />` : "";

          document.getElementById("modal-body").innerHTML = `
            <h2>${repo.name}</h2>
            <p>${repo.description || "No description available."}</p>
            <p><strong>Created:</strong> ${new Date(repo.created_at).toLocaleDateString()}</p>
            <p><strong>Last updated:</strong> ${new Date(repo.updated_at).toLocaleDateString()}</p>
            <p><strong>Topics:</strong> ${topics.join(", ") || "None"}</p>
            ${thumbnailHtml}
            <p><strong>Files:</strong></p>
            <ul>${filesList}</ul>
            <a href="${repo.html_url}" target="_blank">View on GitHub</a>
          `;
          document.getElementById("project-modal").classList.add("show");
        });

        list.appendChild(card);
      });
    } catch (e) {
      console.error("Failed to load repos", e);
    }
  }

  loadRepos();

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");

  modalClose.addEventListener("click", () => modal.classList.remove("show"));
  window.addEventListener("click", e => { if (e.target.id === "project-modal") modal.classList.remove("show"); });
  window.addEventListener("keydown", e => { if (e.key === "Escape") modal.classList.remove("show"); });

  /* =====================================
     Section Glow Dividers
  ====================================== */
  const sectionsWithDividers = Array.from(sections).slice(1);
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY + window.innerHeight / 2;
    sectionsWithDividers.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      section.classList.toggle("divider-active", scrollY >= sectionTop && scrollY < sectionBottom);
    });
  });

/* =====================================
   NOC/SOC Tab Toggle (Resume + About Me)
===================================== */  
const nocTab = document.getElementById('noc-tab');
const socTab = document.getElementById('soc-tab');
const nocResume = document.getElementById('noc-resume');
const socResume = document.getElementById('soc-resume');
const aboutNoc = document.getElementById('about-noc');
const aboutSoc = document.getElementById('about-soc');

nocTab.addEventListener('click', () => {
  // Show NOC, hide SOC
  nocResume.style.display = 'block';
  socResume.style.display = 'none';
  aboutNoc.style.display = 'block';
  aboutSoc.style.display = 'none';

  nocTab.classList.add('active');
  socTab.classList.remove('active');
});

socTab.addEventListener('click', () => {
  // Show SOC, hide NOC
  socResume.style.display = 'block';
  nocResume.style.display = 'none';
  aboutSoc.style.display = 'block';
  aboutNoc.style.display = 'none';

  socTab.classList.add('active');
  nocTab.classList.remove('active');
});




  /* =====================================
     Back to Top Button
  ====================================== */
  const backToTopButton = document.getElementById('back-to-top');

  if (backToTopButton) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
      } else {
        backToTopButton.classList.remove('show');
      }
    });

    backToTopButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
