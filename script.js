document.addEventListener('DOMContentLoaded', function() {
    
    // Header Scroll
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile Menu
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // steps
    const steps = [
        { title: "Fully Assembled CubeSat", desc: "Use the arrows to disassemble the unit in stages" },
        { title: "Solar Panels", desc: "Like any other space craft, a CubeSat needs energy to survive. Solar panels provide the satellite with energy so that it can power its systems. Solar panels are the standard of power generation in Low Earth Orbit." },
        { title: "The Frame", desc: "The frame of the CubeSat holds the parts of the satellite in place like the payloads and core avionics. The frame also helps dissipate excess heat while the satellite is in orbit. When the satellite is launched, the frame helps ensure that all of the parts stay in place and the system is structurally stable." },
        { title: "ADCS", desc: "The ADCS is the satellite's Attitude Determination and Control System. This is what lets the CubeSat move around and reorient itself in space. While not all CubeSat missions require an ADCS, most missions that require some level of precision will." },
        { title: "The Payload", desc: "The payload of the CubeSat is the instrument that gathers the primary scientific data in orbit. Every mission has a different payload, so here we have an example camera payload. This system could image the Earth in fine detail from Low Earth Orbit." },
        { title: "The Computer", desc: "At the heart of the CubeSat is the computer, but don't let its size fool you. Though it may be small, it can be more powerful than the Apollo moon mission's flight computers. Thanks to smart phones, we are able to cram more computational power into a small space than ever before. In some cases, these boards can even run a Linux kernel. Our lab focuses on making these computers stronger and better suited for the space environment." }
    ];

    const directions = {
        0: 'off-left', 1: 'off-down', 2: 'off-back', 3: 'off-back', 
        4: 'off-right', 5: 'off-up', 6: 'off-down', 7: 'off-left', 
        8: 'off-up', 9: 'off-up', 10: 'off-down', 11: 'off-down', 
        12: 'off-up', 13: 'off-front', 14: 'off-up', 15: 'off-right', 16: 'off-front'
    };

    const stepActions = {
        1: [0, 1, 2, 14, 15, 16],
        2: [3, 4, 7, 13],
        3: [5, 6],
        4: [12],
        5: [8, 9, 10, 11]
    };

    let currentStep = 0;
    const layers = document.querySelectorAll('.stack-layer');
    const title = document.getElementById('showcase-title');
    const desc = document.getElementById('showcase-desc');
    const counter = document.getElementById('current-step-num');

    function updateShowcase() {
        layers.forEach((layer) => {
            const idx = parseInt(layer.getAttribute('data-index'));
            layer.classList.remove('off-up', 'off-down', 'off-left', 'off-right', 'off-front', 'off-back', 'spread', 'spread-hide');

            for (let i = 1; i <= currentStep; i++) {
                if (stepActions[i] && stepActions[i].includes(idx)) {
                    if (i === 5) {
                        layer.classList.add('spread');
                        setTimeout(() => {
                            if (currentStep === 5) layer.classList.add('spread-hide');
                        }, 1000);
                    } else {
                        layer.classList.add(directions[idx]);
                    }
                }
            }
        });

        title.innerText = steps[currentStep].title;
        desc.innerText = steps[currentStep].desc;
        counter.innerText = currentStep + 1;
    }

    document.getElementById('next-btn').addEventListener('click', () => {
        currentStep = (currentStep < steps.length - 1) ? currentStep + 1 : 0;
        updateShowcase();
    });

    document.getElementById('prev-btn').addEventListener('click', () => {
        currentStep = (currentStep > 0) ? currentStep - 1 : steps.length - 1;
        updateShowcase();
    });

    updateShowcase();

    // Planets Animation 
    const container = document.getElementById('planet-container');
    if (container) {
        const numPlanets = 15;
        for (let i = 0; i < numPlanets; i++) {
            const planet = document.createElement('div');
            planet.classList.add('planet');
            const size = Math.random() * 50 + 10;
            const radius = (Math.random() * 0.4 + 0.1) * Math.min(window.innerWidth, window.innerHeight);
            const duration = Math.random() * 100 + 50;
            const direction = Math.random() > 0.5 ? 1 : -1;
            const phase = Math.random() * 100;
            
            planet.style.width = `${size}px`;
            planet.style.height = `${size}px`;
            planet.style.setProperty('--radius', `${radius}px`);
            planet.style.animationDuration = `${duration}s`;
            planet.style.animationDirection = direction === 1 ? 'normal' : 'reverse';
            planet.style.background = `linear-gradient(90deg, rgba(20,20,30,1) ${phase - 30}%, rgba(138, 159, 252, 0.4) ${phase}%, rgba(20,20,30,1) ${phase + 30}%)`;
            
            container.appendChild(planet);
        }
    }

    // Scroll fade in
    const faders = document.querySelectorAll('.fade-in');
    const appearOnScroll = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    faders.forEach(fader => appearOnScroll.observe(fader));
});
