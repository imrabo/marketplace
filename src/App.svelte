<script lang="ts">
        import './app.css';

        type Ext = { 
                id: string;
                type: 'plugin' | 'connector';
                name: string;
                description: string;
                owner: string;
                category: string;
                icon: string;
                version: string;
                language: string;
                stars: number;
                compatibility: string;
                provider?: string;
                published: string;
                updated: string;
                operations?: string[];
                auth?: string
         };

        const data: Ext[] = [
                {
                        id: 'focus-board',
                        type: 'plugin',
                        name: 'Focus Board',
                        description: 'A calm workspace for turning scattered tasks into a clear daily plan.',
                        owner: 'northstar-labs',
                        category: 'Productivity',
                        icon: '◫',
                        version: '1.4.2',
                        language: 'TypeScript',
                        stars: 128,
                        compatibility: 'Compatible',
                        published: 'Dec 12, 2026',
                        updated: 'Dec 15, 2026'
                },

                {
                        id: 'prompt-kit',
                        type: 'plugin',
                        name: 'Prompt Kit',
                        description: 'Save, organize, and reuse your best prompts across projects.',
                        owner: 'mira-dev',
                        category: 'AI',
                        icon: '✳',
                        version: '0.8.1',
                        language: 'TypeScript',
                        stars: 86,
                        compatibility: 'Potential',
                        published: 'Dec 10, 2026',
                        updated: 'Dec 14, 2026'
                },

                {
                        id: 'git-bridge',
                        type: 'connector',
                        name: 'GitHub Bridge',
                        description: 'Bring issues, pull requests, and repository activity into your workspace.',
                        owner: 'buildwithlee',
                        category: 'Developer Platforms',
                        icon: '⌘',
                        version: '2.1.0',
                        language: 'TypeScript',
                        stars: 241,
                        compatibility: 'Compatible',
                        provider: 'GitHub',
                        auth: 'OAuth 2.0',
                        operations: ['Read issues', 'List pull requests', 'Watch repositories'],
                        published: 'Dec 8, 2026',
                        updated: 'Dec 16, 2026'
                },

                {
                        id: 'cloud-vault',
                        type: 'connector',
                        name: 'Cloud Vault',
                        description: 'Browse and search files across your shared cloud drives.',
                        owner: 'orbit-tools',
                        category: 'Cloud Storage',
                        icon: '☁',
                        version: '1.2.0',
                        language: 'TypeScript',
                        stars: 73,
                        compatibility: 'Unknown',
                        provider: 'Google Drive',
                        auth: 'OAuth 2.0',
                        operations: ['Search files', 'Read metadata'],
                        published: 'Dec 4, 2026',
                        updated: 'Dec 11, 2026'
                },

                {
                        id: 'meeting-notes',
                        type: 'plugin',
                        name: 'Meeting Notes',
                        description: 'Turn conversations into structured notes and follow-up actions.',
                        owner: 'studio-aya',
                        category: 'Communication',
                        icon: '▤',
                        version: '1.0.3',
                        language: 'JavaScript',
                        stars: 59,
                        compatibility: 'Compatible',
                        published: 'Nov 28, 2026',
                        updated: 'Dec 9, 2026'
                },

                {
                        id: 'data-lens',
                        type: 'plugin',
                        name: 'Data Lens',
                        description: 'A lightweight way to explore datasets and spot useful patterns.',
                        owner: 'datacove',
                        category: 'Analytics',
                        icon: '◉',
                        version: '0.6.4',
                        language: 'Python',
                        stars: 42,
                        compatibility: 'Potential',
                        published: 'Nov 25, 2026',
                        updated: 'Dec 7, 2026'
                }
        ];

        let route = location.hash.slice(1) || '/';
        let query = '';
        let category = 'All';
        let sort = 'Recently published';
        let mobile = false;

        function go(path: string) {
                location.hash = path;
                route = path;
                window.scrollTo(0, 0);
        }

        function matches(e: Ext) {
                return (!query || `${e.name} ${e.description} ${e.owner} ${e.category}`.toLowerCase().includes(query.toLowerCase())) && (category === 'All' || e.category === category);
        }

        $: kind = route.startsWith('/connectors') ? 'connector' : 'plugin';
        $: detail = route.split('/')[2];
        $: selected = data.find((e) => e.id === detail);
        $: directory = route === '/plugins' || route === '/connectors';

        $: results = data.filter((e) => e.type === kind && matches(e)).sort((a, b) => sort === 'Alphabetical'
                ? a.name.localeCompare(b.name)
                : sort === 'Most GitHub stars'
                        ? b.stars - a.stars
                        : sort === 'Recently updated'
                                ? b.updated.localeCompare(a.updated)
                                : b.published.localeCompare(a.published));

        const cats = [
                'All',
                'Productivity',
                'AI',
                'Developer Platforms',
                'Communication',
                'Cloud Storage',
                'Analytics'
        ];
</script>

<svelte:head><title>{selected?`${selected.name} · IMRABO Marketplace`:directory?`${kind==='plugin'?'Plugins':'Connectors'} · IMRABO Marketplace`:'IMRABO Marketplace — Community extensions'}</title><meta name="description" content="Discover community-built plugins and connectors that expand what IMRABO can do."/><meta property="og:title" content="IMRABO Marketplace"/><meta property="og:description" content="Discover community-built plugins and connectors."/></svelte:head>
<header><a class="brand" href="#/" onclick={()=>go('/')}><span class="mark">i</span><span>IMRABO <small>MARKETPLACE</small></span></a><button class="menu" onclick={()=>mobile=!mobile} aria-label="Toggle navigation">☰</button><nav class:open={mobile}><a href="#/" class:active={route==='/'}>Home</a><a href="#/plugins" class:active={route.startsWith('/plugins')} onclick={()=>go('/plugins')}>Plugins</a><a href="#/connectors" class:active={route.startsWith('/connectors')} onclick={()=>go('/connectors')}>Connectors</a></nav><a class="github" href="https://github.com/imrabo/marketplace" target="_blank" rel="noreferrer">GitHub ↗</a></header>
{#if route==='/' || route===''}
<main><section class="hero"><div class="eyebrow"><span class="dot"></span> COMMUNITY EXTENSIONS</div><h1>Extend your<br/><em>IMRABO</em> experience.</h1><p>Discover community-built plugins and connectors that expand what IMRABO can do.</p><div class="search hero-search"><span>⌕</span><input bind:value={query} placeholder="Search plugins and connectors..."/><kbd>↵</kbd></div><div class="hero-actions"><button class="primary" onclick={()=>go('/plugins')}>Explore plugins <span>→</span></button><button class="text-btn" onclick={()=>go('/connectors')}>Browse connectors <span>↗</span></button></div><div class="hero-art"><div class="orbit o1"></div><div class="orbit o2"></div><div class="core">i</div><span class="float f1">✳</span><span class="float f2">⌘</span><span class="float f3">◫</span></div></section>
<section class="section"><div class="section-head"><div><div class="eyebrow">THE COMMUNITY PICKS</div><h2>Featured extensions</h2></div><button class="link" onclick={()=>go('/plugins')}>Browse all extensions ↗</button></div><div class="grid">{#each data.slice(0,4) as e}<button class="card" onclick={()=>go(`/${e.type==='plugin'?'plugins':'connectors'}/${e.id}`)}><div class="card-top"><span class="app-icon">{e.icon}</span><span class="type">{e.type}</span></div><h3>{e.name}</h3><p>{e.description}</p><div class="card-foot"><span>by <b>{e.owner}</b></span><span>★ {e.stars}</span></div></button>{/each}</div></section>
<section class="section categories"><div class="section-head"><div><div class="eyebrow">FIND YOUR NEXT TOOL</div><h2>Explore categories</h2></div></div><div class="category-grid">{#each ['Productivity','AI','Developer Tools','Automation','Communication','Cloud Storage','Databases','Analytics','Project Management'] as c,i}<button onclick={()=>{category=c;go('/plugins')}}><span>{['◫','✳','⌘','↻','▤','☁','◉','◷','▦'][i]}</span>{c}<b>↗</b></button>{/each}</div></section>
<section class="recent"><div><div class="eyebrow">FRESH FROM THE COMMUNITY</div><h2>Recently published</h2><p>New ideas, ready to explore.</p></div><div class="recent-list">{#each data.slice(0,3) as e}<button onclick={()=>go(`/${e.type==='plugin'?'plugins':'connectors'}/${e.id}`)}><span class="app-icon">{e.icon}</span><span class="recent-name"><b>{e.name}</b><small>{e.type} · {e.owner}</small></span><time>{e.published}</time><span>↗</span></button>{/each}</div></section>
<section class="community"><span class="community-mark">i</span><div><div class="eyebrow">BUILT BY THE COMMUNITY</div><h2>Good tools make great work.</h2><p>IMRABO is made more useful by the people who build around it. Explore community projects and discover what others are creating.</p></div><button class="primary" onclick={()=>go('/plugins')}>Explore the directory →</button></section></main>
{:else if directory}<main class="directory"><div class="eyebrow">IMRABO EXTENSIONS / {kind.toUpperCase()}</div><h1>{kind==='plugin'?'Plugins':'Connectors'}<sup>{results.length}</sup></h1><p class="intro">{kind==='plugin'?'Extend your workflow with community-built tools and experiences.':'Connect IMRABO to the services and tools you use every day.'}</p><div class="toolbar"><div class="search"><span>⌕</span><input bind:value={query} placeholder="Search by name, developer, or description..."/></div><select bind:value={sort} aria-label="Sort extensions"><option>Recently published</option><option>Recently updated</option><option>Most GitHub stars</option><option>Alphabetical</option></select></div><div class="filter-row">{#each cats as c}<button class:chosen={category===c} onclick={()=>category=c}>{c}</button>{/each}</div><div class="grid directory-grid">{#each results as e}<button class="card" onclick={()=>go(`/${kind==='plugin'?'plugins':'connectors'}/${e.id}`)}><div class="card-top"><span class="app-icon">{e.icon}</span><span class="compat">{e.compatibility}</span></div><h3>{e.name}</h3><p>{e.description}</p><div class="tags"><span>{e.category}</span><span>{e.language}</span></div><div class="card-foot"><span>by <b>{e.owner}</b></span><span>★ {e.stars} <i>GitHub</i></span></div></button>{/each}</div>{#if !results.length}<div class="empty"><span>⌕</span><h2>No extensions found</h2><p>Try a different search or category.</p><button class="text-btn" onclick={()=>{query='';category='All'}}>Clear filters ↗</button></div>{/if}</main>
{:else if selected}<main class="detail"><button class="back" onclick={()=>go(`/${kind==='plugin'?'plugins':'connectors'}`)}>← Back to {kind==='plugin'?'plugins':'connectors'}</button><div class="detail-head"><span class="detail-icon">{selected.icon}</span><div><div class="eyebrow">{selected.type.toUpperCase()} / {selected.category.toUpperCase()}</div><h1>{selected.name}</h1><p>{selected.description}</p></div><a class="primary" href={`https://github.com/${selected.owner}/${selected.id}`} target="_blank" rel="noreferrer">View repository ↗</a></div><div class="detail-columns"><article><h2>Overview</h2><p>{selected.description} Explore the project repository for setup guidance, source code, and release notes.</p><h2>Details</h2><dl><dt>Publisher on GitHub</dt><dd><a href={`https://github.com/${selected.owner}`} target="_blank" rel="noreferrer">@{selected.owner} ↗</a></dd><dt>Repository owner</dt><dd>{selected.owner} <span class="muted">(original author not specified)</span></dd><dt>Version</dt><dd>{selected.version}</dd><dt>Language</dt><dd>{selected.language}</dd><dt>Compatibility</dt><dd>{selected.compatibility}</dd><dt>License</dt><dd>Not specified</dd><dt>First published</dt><dd>{selected.published}</dd><dt>Repository updated</dt><dd>{selected.updated}</dd>{#if selected.provider}<dt>Provider</dt><dd>{selected.provider}</dd><dt>Authentication</dt><dd>{selected.auth}</dd><dt>Operations</dt><dd>{selected.operations?.join(', ')}</dd>{:else}<dt>Platforms</dt><dd>Unknown</dd><dt>Permissions</dt><dd>Not specified</dd>{/if}</dl></article><aside><div class="side-box"><h3>Project links</h3><a href={`https://github.com/${selected.owner}/${selected.id}`} target="_blank" rel="noreferrer">GitHub repository ↗</a><span>Documentation not specified</span></div><div class="side-box"><h3>About the publisher</h3><b>@{selected.owner}</b><p>Repository owner. Original authorship has not been verified.</p><a href={`https://github.com/${selected.owner}`} target="_blank" rel="noreferrer">View GitHub profile ↗</a></div></aside></div></main>
{:else}<main class="not-found"><div class="eyebrow">404 / PAGE NOT FOUND</div><h1>This extension isn’t here.</h1><p>The link may be out of date, or the extension may have moved.</p><button class="primary" onclick={()=>go('/')}>Return home →</button></main>{/if}
<footer><a class="brand" href="#/" onclick={()=>go('/')}><span class="mark">i</span><span>IMRABO <small>MARKETPLACE</small></span></a><span>Community extensions for a more capable workspace.</span><a href="https://github.com/imrabo/marketplace" target="_blank" rel="noreferrer">Open source on GitHub ↗</a></footer>
