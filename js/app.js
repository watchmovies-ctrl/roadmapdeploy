document.addEventListener('DOMContentLoaded', () => {

    // --- Intro Screen Logic ---
    const introScreen = document.getElementById('intro-screen');
    const getStartedBtn = document.getElementById('get-started-btn');

    if (introScreen && getStartedBtn) {
        // Ensure overlay is visible and scrolling is disabled on load
        introScreen.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        getStartedBtn.addEventListener('click', () => {
            introScreen.classList.add('fade-out');
            setTimeout(() => {
                introScreen.style.display = 'none';
                document.body.style.overflow = 'auto';
            }, 800); // Match transition speed in CSS
        });
    }

    // --- State ---
    const state = {
        activeSection: localStorage.getItem('v6_activeSection') || 'orientation-philosophy',
        viewMode: 'curriculum',
        theme: localStorage.getItem('v6_theme') || 'dark',
        progress: JSON.parse(localStorage.getItem('v6_progress')) || {}
    };

    // --- Roadmap Configurations ---
    const roadmapConfig = {
        'Frontend Engineering': [
            { label: 'Philosophy', step: 1 },
            { label: 'HTML', step: 2 },
            { label: 'CSS', step: 3 },
            { label: 'JS Runtime', step: 4 },
            { label: 'Modern', step: 5 },
            { label: 'React', step: 6 },
            { label: 'Next.js', step: 7 }
        ],
        'Backend Engineering': [
            { label: 'Philosophy', step: 1 },
            { label: 'Stage 1: Flask', step: 2 },
            { label: 'Stage 2: Advanced', step: 3 },
            { label: 'Stage 3: Django', step: 4 }
        ],
        'Database Engineering': [
            { label: 'Philosophy', step: 1 },
            { label: 'SQL Mastery', step: 2 },
            { label: 'Cloud DBs', step: 3 }
        ],
        'Deployment': [
            { label: 'Philosophy', step: 1 },
            { label: 'Hosting', step: 2 }
        ]
    };

    // --- DOM ---
    const sidebarNav = document.getElementById('sidebar-nav');
    const mainContent = document.getElementById('main-content');
    const themeToggle = document.getElementById('theme-toggle');

    // --- Init ---
    applyTheme(state.theme);
    renderSidebar();
    loadSection(state.activeSection);

    // --- Event Listeners ---
    themeToggle.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('v6_theme', state.theme);
        applyTheme(state.theme);
    });

    // --- Core Logic ---

    function applyTheme(theme) {
        document.body.setAttribute('data-theme', theme);
    }

    function renderSidebar() {
        sidebarNav.innerHTML = '';

        navigationStructure.forEach(cat => {
            const catEl = document.createElement('div');
            catEl.className = 'nav-category';
            catEl.textContent = cat.category;
            sidebarNav.appendChild(catEl);

            cat.items.forEach(item => {
                const el = document.createElement('div');
                el.className = `nav-item ${item.id === state.activeSection ? 'active' : ''}`;
                el.innerHTML = `<span>${item.label}</span>`;
                el.onclick = () => setActiveSection(item.id);
                sidebarNav.appendChild(el);
            });
        });
    }

    function setActiveSection(id) {
        state.activeSection = id;
        localStorage.setItem('v6_activeSection', id);
        renderSidebar();
        loadSection(id);
    }

    function loadSection(id) {
        const data = roadmapData[id];
        if (!data) return;

        mainContent.innerHTML = '';
        mainContent.scrollTop = 0;

        const container = document.createElement('div');

        // TAG
        const tag = document.createElement('span');
        tag.className = 'tag';
        tag.textContent = data.category;
        container.appendChild(tag);

        // DYNAMIC HORIZONTAL ROADMAP
        // Check if we have a config for this category and the current page has a 'step'
        if (roadmapConfig[data.category] && data.step) {
            renderHorizontalRoadmap(container, roadmapConfig[data.category], data.step);
        }

        // HERO QUOTE (Handles newlines)
        if (data.hero_quote) {
            const hero = document.createElement('div');
            hero.className = 'hero-quote';
            hero.innerHTML = data.hero_quote.replace(/\n/g, '<br/>');
            container.appendChild(hero);
        } else {
            const h1 = document.createElement('h1');
            h1.textContent = data.title;
            container.appendChild(h1);
        }

        // DESCRIPTION
        if (data.description) {
            const desc = document.createElement('p');
            desc.className = 'description';
            desc.textContent = data.description;
            container.appendChild(desc);
        }

        // PRINCIPLES / LAWS (New Feature)
        if (data.principles) {
            const pGrid = document.createElement('div');
            pGrid.className = 'principles-grid';
            data.principles.forEach(p => {
                const col = document.createElement('div');
                col.className = 'principle-card';
                col.innerHTML = `
                    <div class="p-title"># ${p.title}</div>
                    <div class="p-desc">${p.desc}</div>
                `;
                pGrid.appendChild(col);
            });
            container.appendChild(pGrid);
        }

        // COMPARISON CARDS (New Feature)
        if (data.comparisons) {
            data.comparisons.forEach(cmp => {
                const cmpBox = document.createElement('div');
                cmpBox.className = 'comparison-box';
                cmpBox.innerHTML = `<h3 class="cmp-title">${cmp.title}</h3>`;

                const grid = document.createElement('div');
                grid.className = 'comparison-grid';
                cmp.items.forEach(item => {
                    const row = document.createElement('div');
                    row.className = 'cmp-row';
                    row.innerHTML = `
                        <div class="cmp-key">${item.key}</div>
                        <div class="cmp-val">${item.val}</div>
                    `;
                    grid.appendChild(row);
                });
                cmpBox.appendChild(grid);
                container.appendChild(cmpBox);
            });
        }

        // HOSTING GRID (New Feature V10)
        if (data.hosting_platforms) {
            const hGrid = document.createElement('div');
            hGrid.className = 'hosting-grid';
            data.hosting_platforms.forEach(p => {
                const card = document.createElement('div');
                card.className = 'hosting-card';
                card.innerHTML = `
                    <div class="host-header">
                        <div class="host-name">${p.name}</div>
                        <div class="host-tier">${p.free_tier} Tier</div>
                    </div>
                    <div class="host-body">
                        <div class="host-best"><strong>Best for:</strong> ${p.best_for}</div>
                        <div class="host-reason">${p.reason}</div>
                        <div class="host-diff">
                            <span class="diff-label">Difficulty:</span> ${p.difficulty}
                        </div>
                    </div>
                `;
                hGrid.appendChild(card);
            });
            container.appendChild(hGrid);
        }

        // DEPLOYMENT GUIDES / TIMELINES (New Feature V10)
        if (data.deployment_guides) {
            data.deployment_guides.forEach(guide => {
                const guideBox = document.createElement('div');
                guideBox.className = 'guide-box';

                const title = document.createElement('h3');
                title.className = 'guide-title';
                title.textContent = guide.title;
                guideBox.appendChild(title);

                const timeline = document.createElement('div');
                timeline.className = 'timeline-container';

                guide.steps.forEach((step, idx) => {
                    const stepEl = document.createElement('div');
                    stepEl.className = 'timeline-step';
                    stepEl.innerHTML = `
                        <div class="step-marker">${idx + 1}</div>
                        <div class="step-content">
                            <div class="step-name">${step.name}</div>
                            <div class="step-desc">${step.desc}</div>
                            ${step.tip ? `<div class="step-tip">💡 ${step.tip}</div>` : ''}
                        </div>
                    `;
                    timeline.appendChild(stepEl);
                });
                guideBox.appendChild(timeline);

                // Guide Resources (Video Grid)
                if (guide.resources) {
                    const vGrid = document.createElement('div');
                    vGrid.className = 'video-grid small-grid';
                    guide.resources.forEach(res => {
                        const link = document.createElement('a');
                        link.className = 'video-card compact';
                        link.href = res.url;
                        link.target = "_blank";
                        link.innerHTML = `
                            <div class="video-thumb-container">
                                <img src="${res.img}" class="video-thumb">
                            </div>
                            <div class="video-info">
                                <div class="video-title small">${res.title}</div>
                            </div>
                        `;
                        vGrid.appendChild(link);
                    });
                    guideBox.appendChild(vGrid);
                }

                container.appendChild(guideBox);
            });
        }



        // DECISION PATHS (New V12)
        if (data.decision_paths) {
            const dpSection = document.createElement('div');
            dpSection.className = 'decision-section';

            const title = document.createElement('h3');
            title.className = 'section-title-large';
            title.textContent = data.decision_paths.title;
            dpSection.appendChild(title);

            if (data.decision_paths.subtitle) {
                const sub = document.createElement('p');
                sub.className = 'section-subtitle';
                sub.innerHTML = data.decision_paths.subtitle.replace(/\n/g, '<br/>');
                dpSection.appendChild(sub);
            }

            const grid = document.createElement('div');
            grid.className = 'decision-grid';

            data.decision_paths.cards.forEach(card => {
                const el = document.createElement('div');
                el.className = 'decision-card';
                el.innerHTML = `
                    <div class="dc-type">${card.type}</div>
                    <div class="dc-platform">${card.platform}</div>
                    <div class="dc-why">${card.why}</div>
                `;
                grid.appendChild(el);
            });
            dpSection.appendChild(grid);
            container.appendChild(dpSection);
        }


        // PRODUCTION READINESS (New V12)
        if (data.production_readiness) {
            const prodSection = document.createElement('div');
            prodSection.className = 'prod-section';

            const title = document.createElement('h3');
            title.className = 'section-title-large';
            title.textContent = data.production_readiness.title;
            prodSection.appendChild(title);

            if (data.production_readiness.subtitle) {
                const sub = document.createElement('p');
                sub.className = 'section-subtitle';
                sub.textContent = data.production_readiness.subtitle;
                prodSection.appendChild(sub);
            }

            const grid = document.createElement('div');
            grid.className = 'prod-grid';

            data.production_readiness.cards.forEach(card => {
                const el = document.createElement('div');
                el.className = 'prod-card';
                el.innerHTML = `
                    <div class="prod-icon-box">
                       ${getIconSvg(card.icon)}
                    </div>
                    <div class="prod-content">
                        <div class="prod-title">${card.title}</div>
                        <div class="prod-explanation">${card.explanation}</div>
                        <div class="prod-why-label">Why it matters</div>
                        <div class="prod-why">${card.why_matters}</div>
                    </div>
                `;
                grid.appendChild(el);
            });
            prodSection.appendChild(grid);
            container.appendChild(prodSection);
        }



        // ADVANCED ENGINEERING (New V13)
        if (data.progress_path) {
            const pathContainer = document.createElement('div');
            pathContainer.className = 'advanced-progress-path';

            data.progress_path.forEach((step, index) => {
                const stepEl = document.createElement('div');
                stepEl.className = 'progress-step';
                if (step === 'Engineer') stepEl.classList.add('glow-step');
                stepEl.textContent = step;
                pathContainer.appendChild(stepEl);

                if (index < data.progress_path.length - 1) {
                    const arrow = document.createElement('div');
                    arrow.className = 'progress-arrow';
                    arrow.innerHTML = '→';
                    pathContainer.appendChild(arrow);
                }
            });
            container.appendChild(pathContainer);
        }

        if (data.tiers) {
            const tierGrid = document.createElement('div');
            tierGrid.className = 'tier-grid';

            data.tiers.forEach(tier => {
                const tierCard = document.createElement('div');
                tierCard.className = 'tier-card';

                tierCard.innerHTML = `
                    <div class="tier-header">
                        <h3 class="tier-title">${tier.title}</h3>
                        <p class="tier-desc">${tier.descriptor}</p>
                    </div>
                    <ul class="tier-items">
                        ${tier.items.map(item => `<li><span class="tier-check">✔</span> ${item}</li>`).join('')}
                    </ul>
                `;
                tierGrid.appendChild(tierCard);
            });
            container.appendChild(tierGrid);

            // Divider after tiers
            const divider = document.createElement('hr');
            divider.className = 'section-divider';
            container.appendChild(divider);
        }

        // CURATED RESOURCES (New V12)
        if (data.curated_resources) {
            const h2 = document.createElement('h2');
            h2.className = 'section-title-large';
            h2.style.marginBottom = '0.5rem';
            h2.textContent = data.curated_resources.title;
            container.appendChild(h2);

            if (data.curated_resources.label) {
                const label = document.createElement('div');
                label.className = 'curated-label';
                label.textContent = data.curated_resources.label;
                container.appendChild(label);
            }

            const grid = document.createElement('div');
            grid.className = 'curated-grid';

            data.curated_resources.items.forEach(item => {
                const card = document.createElement('a');
                card.className = 'curated-card glass-card';
                card.href = item.url;
                card.target = "_blank";

                // Difficulty badge color logic
                let diffClass = 'diff-advanced';
                if (item.difficulty.includes('Intermediate')) diffClass = 'diff-inter';

                card.innerHTML = `
                    <div class="curated-thumb-container">
                        <img src="${item.img}" class="curated-thumb" alt="${item.title}">
                        <div class="curated-duration">${item.duration}</div>
                    </div>
                    <div class="curated-content">
                        <div class="curated-tags">
                            <span class="skill-tag">${item.tag}</span>
                            <span class="diff-badge ${diffClass}">${item.difficulty}</span>
                        </div>
                        <h4 class="curated-title">${item.title}</h4>
                        <div class="curated-action">Watch Now &rarr;</div>
                    </div>
                `;
                grid.appendChild(card);
            });
            container.appendChild(grid);
        }

        // FINAL MICRO LINE
        if (data.final_micro_line) {
            const line = document.createElement('div');
            line.className = 'final-micro-line';
            line.textContent = data.final_micro_line;
            container.appendChild(line);
        }



        // NEXT STEPS (New Feature V10)
        if (data.next_steps) {
            const nextBox = document.createElement('div');
            nextBox.className = 'next-steps-card';
            nextBox.innerHTML = `
                <h3>${data.next_steps.title}</h3>
                <p>${data.next_steps.desc}</p>
                <div class="next-tags">
                    ${data.next_steps.items.map(i => `<span class="next-tag">${i}</span>`).join('')}
                </div>
            `;
            container.appendChild(nextBox);
        }

        // VIEW CONTROLS & TABS
        // Logic:
        // 1. If hide_view_controls is true -> Hide everything (e.g. Hosting page)
        // 2. If system_view is missing -> Hide controls, force Curriculum mode
        // 3. Otherwise -> Show controls

        if (data.hide_view_controls) {
            // Case 1: Explicitly hidden
            // No controls rendered
        } else if (!data.system_view) {
            // Case 2: Data missing -> Force Curriculum, No Controls
            state.viewMode = 'curriculum';
            // We do NOT render the controls div here.
        } else {
            // Case 3: Standard Page with System View -> Render Controls
            const controls = document.createElement('div');
            controls.className = 'view-controls';
            controls.innerHTML = `
                <button class="view-btn ${state.viewMode === 'curriculum' ? 'active' : ''}" id="btn-curriculum">Curriculum</button>
                <button class="view-btn ${state.viewMode === 'system' ? 'active' : ''}" id="btn-system">System View</button>
            `;
            container.appendChild(controls);

            // SYSTEM VIEW CONTAINER
            const sysContainer = document.createElement('div');
            sysContainer.className = `system-view-container ${state.viewMode === 'system' ? 'active' : ''}`;

            // Render diagram (or fallback if somehow data is missing but we got here)
            renderSystemDiagram(sysContainer, data.system_view);
            container.appendChild(sysContainer);

            // Bind Controls (Event Delegation would be better but keeping style)
            setTimeout(() => {
                const btnCurriculum = document.getElementById('btn-curriculum');
                const btnSystem = document.getElementById('btn-system');

                if (btnCurriculum && btnSystem) {
                    btnCurriculum.onclick = () => {
                        state.viewMode = 'curriculum';
                        sysContainer.classList.remove('active');
                        // Toggle skill tree display
                        const tree = container.querySelector('.skill-tree');
                        if (tree) tree.style.display = 'flex';
                        updateViewButtons();
                    };
                    btnSystem.onclick = () => {
                        state.viewMode = 'system';
                        sysContainer.classList.add('active');
                        // Toggle skill tree display
                        const tree = container.querySelector('.skill-tree');
                        if (tree) tree.style.display = 'none';
                        updateViewButtons();
                    };
                }
            }, 0);
        }

        // CURRICULUM (SKILL TREE)
        // Always render this, but display depends on viewMode
        // If system view is missing, viewMode is forced to 'curriculum', so this shows.
        const currContainer = document.createElement('div');
        currContainer.className = 'skill-tree';
        currContainer.style.display = state.viewMode === 'curriculum' ? 'flex' : 'none';

        if (data.skills) {
            data.skills.forEach(skillBlock => {
                const node = document.createElement('div');
                node.className = 'skill-node expanded';

                const head = document.createElement('div');
                head.className = 'skill-header';
                head.innerHTML = `<span class="skill-title">${skillBlock.title}</span>`;
                head.onclick = () => {
                    node.classList.toggle('expanded');
                };

                const content = document.createElement('div');
                content.className = 'skill-content';

                const list = document.createElement('div');
                list.className = 'subskill-list';

                skillBlock.subskills.forEach(sub => {
                    const status = state.progress[sub.name] || 'not-started';
                    const card = document.createElement('div');
                    card.className = 'subskill-card';
                    card.dataset.status = status;
                    card.innerHTML = `
                            <div class="status-indicator"></div>
                            <div class="subskill-name">${sub.name}</div>
                            <div class="subskill-desc">${sub.desc}</div>
                        `;
                    card.onclick = (e) => {
                        e.stopPropagation();
                        cycleProgress(sub.name, card);
                    };
                    list.appendChild(card);
                });

                content.appendChild(list);
                node.appendChild(head);
                node.appendChild(content);
                currContainer.appendChild(node);
            });
        }

        // RESOURCES within Curriculum container
        if (data.resources) {
            const h2 = document.createElement('h2');
            h2.className = 'section-title';
            h2.textContent = "Curated Mastery Assets";
            currContainer.appendChild(h2);

            const grid = document.createElement('div');
            grid.className = 'video-grid';

            data.resources.forEach(res => {
                const link = document.createElement('a');
                link.className = 'video-card';
                link.href = res.url;
                link.target = "_blank";
                link.innerHTML = `
                        <div class="video-thumb-container">
                            <img src="${res.img}" class="video-thumb">
                            <div class="video-play-icon">▶</div>
                        </div>
                        <div class="video-info">
                            <div class="video-author">${res.author}</div>
                            <div class="video-title">${res.title}</div>
                            <div class="video-action">Watch Masterclass &rarr;</div>
                        </div>
                    `;
                grid.appendChild(link);
            });
            currContainer.appendChild(grid);
        }

        container.appendChild(currContainer);

        // PHILOSOPHY ENHANCEMENTS (New)
        if (id === 'orientation-philosophy') {
            renderPhilosophyEnhancements(container, data);
        }

        // FULL ROADMAP MODULES (New)
        if (data.full_modules) {
            renderFullRoadmapModules(container, data.full_modules);
        }

        mainContent.appendChild(container);
    }

    function renderFullRoadmapModules(container, modules) {
        const modulesContainer = document.createElement('div');
        modulesContainer.className = 'principles-grid'; // Reuse grid for card layout
        modulesContainer.style.marginTop = '40px';

        modules.forEach(mod => {
            const card = document.createElement('div');
            card.className = 'principle-card';
            card.style.height = 'auto';
            card.style.display = 'block';
            card.style.padding = '32px';

            let unitsHtml = '';
            if (mod.units) {
                mod.units.forEach(unit => {
                    unitsHtml += `
                        <div style="margin-bottom: 24px;">
                            <div style="font-weight: 700; color: var(--accent-primary); font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 8px;">${unit.title}</div>
                            <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px;">
                                ${unit.bullets.map(b => `<li style="background: rgba(255,255,255,0.05); padding: 4px 10px; border-radius: 4px; font-size: 12px; border: 1px solid var(--border-subtle);">${b}</li>`).join('')}
                            </ul>
                        </div>
                    `;
                });
            }

            let projectsHtml = '';
            if (mod.projects) {
                projectsHtml = `
                    <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border-subtle);">
                        <div style="font-weight: 700; color: var(--status-mastered); font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px;">Featured Projects</div>
                        <ul style="list-style: none; padding: 0; margin: 0; display: flex; flex-wrap: wrap; gap: 8px;">
                            ${mod.projects.map(p => `<li style="background: rgba(16, 185, 129, 0.1); color: var(--status-mastered); padding: 5px 12px; border-radius: var(--radius-full); font-size: 12px; font-weight: 600;">${p}</li>`).join('')}
                        </ul>
                    </div>
                `;
            }

            card.innerHTML = `
                <div class="p-title" style="font-size: 20px; font-weight: 800; margin-bottom: 24px; color: var(--text-primary);">${mod.title}</div>
                ${unitsHtml}
                ${projectsHtml}
            `;
            modulesContainer.appendChild(card);
        });

        container.appendChild(modulesContainer);
    }

    function renderPhilosophyEnhancements(container, data) {
        // 1. Engineering Journey Map
        if (data.journey_map) {
            const section = createPhilosophySection('Engineering Journey Map (Visual Summary)');
            const map = document.createElement('div');
            map.className = 'journey-map';
            data.journey_map.forEach((node, idx) => {
                const nodeEl = document.createElement('div');
                nodeEl.className = 'journey-node';
                nodeEl.textContent = node;
                map.appendChild(nodeEl);
                if (idx < data.journey_map.length - 1) {
                    const arrow = document.createElement('div');
                    arrow.className = 'journey-arrow';
                    arrow.innerHTML = '→';
                    map.appendChild(arrow);
                }
            });
            section.appendChild(map);
            container.appendChild(section);
        }

        // 2. Why This Roadmap Exists
        if (data.why_roadmap) {
            const section = createPhilosophySection('Why This Roadmap Exists');
            const grid = document.createElement('div');
            grid.className = 'principles-grid'; // Reuse existing grid style
            data.why_roadmap.forEach(item => {
                const card = document.createElement('div');
                card.className = 'principle-card';
                card.innerHTML = `
                    <div class="p-title">${item.title}</div>
                    <div class="p-desc">${item.desc}</div>
                `;
                grid.appendChild(card);
            });
            section.appendChild(grid);
            container.appendChild(section);
        }

        // 3. Engineering Mindset Cards
        if (data.mindset_cards) {
            const section = createPhilosophySection('Engineering Mindset Cards');
            const grid = document.createElement('div');
            grid.className = 'principles-grid'; // Reuse existing grid style
            data.mindset_cards.forEach(item => {
                const card = document.createElement('div');
                card.className = 'principle-card';
                card.innerHTML = `
                    <div class="p-title">${item.title}</div>
                    <div class="p-desc">${item.desc}</div>
                `;
                grid.appendChild(card);
            });
            section.appendChild(grid);
            container.appendChild(section);
        }

        // 4. Real Project Flow Diagram
        if (data.project_flow) {
            const section = createPhilosophySection('Real Project Flow Diagram');
            const flow = document.createElement('div');
            flow.className = 'flow-diagram';
            data.project_flow.forEach((step, idx) => {
                const stepEl = document.createElement('div');
                stepEl.className = 'flow-box';
                stepEl.textContent = step;
                flow.appendChild(stepEl);
                if (idx < data.project_flow.length - 1) {
                    const arrow = document.createElement('div');
                    arrow.className = 'journey-arrow';
                    arrow.style.textAlign = 'center';
                    arrow.innerHTML = '→';
                    flow.appendChild(arrow);
                }
            });
            section.appendChild(flow);
            container.appendChild(section);
        }

        // 5. Skill Dependency Map
        if (data.skill_dependencies) {
            const section = createPhilosophySection('Skill Dependency Map');
            const groups = document.createElement('div');
            groups.className = 'skill-dependency-groups';
            data.skill_dependencies.forEach(group => {
                const groupEl = document.createElement('div');
                groupEl.className = 'skill-group';
                groupEl.innerHTML = `<div class="group-title">${group.category}</div>`;
                const chain = document.createElement('div');
                chain.className = 'dependency-chain';
                group.chain.forEach((item, idx) => {
                    const itemEl = document.createElement('span');
                    itemEl.className = 'chain-item';
                    itemEl.textContent = item;
                    chain.appendChild(itemEl);
                    if (idx < group.chain.length - 1) {
                        const arrow = document.createElement('span');
                        arrow.className = 'chain-arrow';
                        arrow.innerHTML = '→';
                        chain.appendChild(arrow);
                    }
                });
                groupEl.appendChild(chain);
                groups.appendChild(groupEl);
            });
            section.appendChild(groups);
            container.appendChild(section);
        }

        // 6. Engineer Levels Section
        if (data.engineer_levels) {
            const section = createPhilosophySection('Engineer Levels Section');
            const grid = document.createElement('div');
            grid.className = 'level-grid';
            data.engineer_levels.forEach(lvl => {
                const card = document.createElement('div');
                card.className = 'level-card';
                card.innerHTML = `
                    <span class="level-tag">${lvl.level}</span>
                    <div class="level-name">${lvl.name}</div>
                    <div class="p-desc" style="margin-top:8px">${lvl.desc}</div>
                `;
                grid.appendChild(card);
            });
            section.appendChild(grid);
            container.appendChild(section);
        }

        // 7. Real World Engineering Skills
        if (data.real_world_skills) {
            const section = createPhilosophySection('Real World Engineering Skills');
            const grid = document.createElement('div');
            grid.className = 'small-skill-grid';
            data.real_world_skills.forEach(skill => {
                const card = document.createElement('div');
                card.className = 'small-skill-card';
                card.textContent = skill;
                grid.appendChild(card);
            });
            section.appendChild(grid);
            container.appendChild(section);
        }

        // 8. Architecture Thinking Diagram
        if (data.architecture_thinking) {
            const section = createPhilosophySection('Architecture Thinking Diagram');
            const pipeline = document.createElement('div');
            pipeline.className = 'archi-pipeline';
            data.architecture_thinking.forEach((node, idx) => {
                const nodeEl = document.createElement('div');
                nodeEl.className = 'archi-node';
                nodeEl.textContent = node;
                pipeline.appendChild(nodeEl);
                if (idx < data.architecture_thinking.length - 1) {
                    const arrow = document.createElement('div');
                    arrow.className = 'journey-arrow';
                    arrow.innerHTML = '→';
                    pipeline.appendChild(arrow);
                }
            });
            section.appendChild(pipeline);
            container.appendChild(section);
        }

        // 9. Closing Meaning Section
        if (data.closing_meaning) {
            const closing = document.createElement('div');
            closing.className = 'closing-statement';
            closing.textContent = data.closing_meaning;
            container.appendChild(closing);
        }
    }

    function createPhilosophySection(title) {
        const section = document.createElement('div');
        section.className = 'philosophy-section';
        section.innerHTML = `<span class="section-label">${title}</span>`;
        return section;
    }


    function renderHorizontalRoadmap(container, steps, currentStep) {
        const wrapper = document.createElement('div');
        wrapper.className = 'category-roadmap';

        steps.forEach((s, idx) => {
            const item = document.createElement('div');
            let status = 'upcoming';
            if (s.step < currentStep) status = 'completed';
            if (s.step === currentStep) status = 'active';

            item.className = `roadmap-step status-${status}`;
            item.innerHTML = `
                <div class="step-dot"></div>
                <span class="step-label">${s.label}</span>
            `;

            if (idx < steps.length - 1) {
                const line = document.createElement('div');
                line.className = `step-line ${s.step < currentStep ? 'filled' : ''}`;
                wrapper.appendChild(item);
                wrapper.appendChild(line);
            } else {
                wrapper.appendChild(item);
            }
        });

        container.appendChild(wrapper);
    }

    function updateViewButtons() {
        const btnCur = document.getElementById('btn-curriculum');
        const btnSys = document.getElementById('btn-system');
        if (btnCur) btnCur.className = `view-btn ${state.viewMode === 'curriculum' ? 'active' : ''}`;
        if (btnSys) btnSys.className = `view-btn ${state.viewMode === 'system' ? 'active' : ''}`;
    }

    function renderSystemDiagram(container, data) {
        container.innerHTML = '';

        // Safety Fallback (Task Requirement Step 1)
        if (!data) {
            const fallbackData = {
                type: 'diagram',
                nodes: ["Client", "API", "Business Logic", "Database", "Cache", "Response"]
            };
            data = fallbackData;

            // Optional: Add a small warning or note if desired, but sticking to clean UI.
            // console.warn("System View data missing, rendering fallback.");
        }

        if (data.type === 'diagram') {
            data.nodes.forEach((node, idx) => {
                const el = document.createElement('div');
                el.className = 'sys-node';
                el.textContent = node;
                container.appendChild(el);

                if (idx < data.nodes.length - 1) {
                    const arrow = document.createElement('div');
                    arrow.className = 'sys-arrow';
                    container.appendChild(arrow);
                }
            });
        } else if (data.type === 'text') {
            const el = document.createElement('div');
            el.className = 'sys-node-text';
            el.textContent = data.content;
            container.appendChild(el);
        }
    }

    function cycleProgress(name, card) {
        const current = state.progress[name] || 'not-started';
        const next = {
            'not-started': 'learning',
            'learning': 'mastered',
            'mastered': 'not-started'
        }[current];

        state.progress[name] = next;
        localStorage.setItem('v6_progress', JSON.stringify(state.progress));

        card.dataset.status = next;
    }
    function getIconSvg(name) {
        // Simple map for icons/emojis/svgs
        // In a real app these would be actual SVGs
        const icons = {
            'lock': '🔒',
            'floppy_disk': '💾',
            'bug': '🐛',
            'chart_with_upwards_trend': '📈'
        };
        // fallback to emoji directly if not found in map, or use placeholder
        return icons[name] || name;
    }
});
