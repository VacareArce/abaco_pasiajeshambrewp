const app = {
    // DATOS
    colors: { purple: '#5C2D91', orange: '#F47920', teal: '#00A99D', pink: '#E91D63' },
    tags: ['Todos', 'Desnutrición Crónica', 'Desnutrición Aguda', 'Agua Potable', 'Hambre Oculta', 'Soluciones', 'Migración'],
    locations: [
        { name: 'La Guajira', description: 'Epicentro de la crisis. 69.3% inseguridad alimentaria.', count: 4 },
        { name: 'Chocó', description: 'Selva y lluvia, pero sin agua potable.', count: 1 },
        { name: 'Santander', description: 'Ruta de migrantes en riesgo extremo.', count: 1 },
        { name: 'Buenaventura', description: 'El puerto principal con hambre oculta.', count: 1 },
    ],
    videos: [
        { id: 'sofia-maria', title: 'Sofía y María: La Cara de la Desnutrición', description: '5,204,000 personas en Colombia son menos inteligentes y más pobres por desnutrición crónica.', youtubeId: 'lOvAQpPExnA', season: 'Historias Clave', location: 'Nacional', tags: ['Desnutrición Crónica', 'Infancia'], duration: '03:45' },
        { id: 't1-trailer', title: 'Tráiler Temporada 1: La Paradoja', description: 'Colombia es un país hermoso, pero también es hambre. Un recorrido de 15.000 km.', youtubeId: 'V0Y7Ax4ZJlg', season: 'Temporada 1', location: 'General', tags: ['Documental', 'Introducción'], duration: '02:10' },
        { id: 't1-ep1', title: 'T1 E1: El Inicio del Recorrido', description: '22 millones de personas con dificultades para acceder a alimentos. El comienzo de una travesía.', youtubeId: 'mA4JpM0m6UU', season: 'Temporada 1', location: 'Andina', tags: ['Pobreza', 'Acceso a Alimentos'], duration: '15:20' },
        { id: 't1-ep2', title: 'T1 E2: Migración y Hambre', description: 'Villa de Leyva y Barichara. La crisis de los caminantes venezolanos.', youtubeId: 'OMKuVE3ify4', season: 'Temporada 1', location: 'Santander', tags: ['Migración', 'Desnutrición Aguda'], duration: '14:50' },
        { id: 't1-ep3', title: 'T1 E3: Sed en el Paraíso', description: 'Tayrona, Chocó y Buenaventura. Pueblos sobre el agua sin nada que beber.', youtubeId: 'SfgtXnb3vGM', season: 'Temporada 1', location: 'Pacífico', tags: ['Agua Potable', 'Paradoja'], duration: '16:10' },
        { id: 't2-trailer', title: 'Tráiler T2: La Guajira', description: 'Se nos están muriendo los niños. Una mirada cruda a la crisis humanitaria.', youtubeId: 'LFx3Pidb1Vs', season: 'Temporada 2', location: 'La Guajira', tags: ['La Guajira', 'Crisis Humanitaria'], duration: '02:30' },
        { id: 't2-ep1', title: 'T2 E1: El Caso de Erika', description: 'En La Guajira, el 69.3% de hogares padece hambre. La historia de Erika.', youtubeId: 'dbZ0NHWX5x0', season: 'Temporada 2', location: 'La Guajira', tags: ['La Guajira', 'Mortalidad Infantil'], duration: '18:00' },
        { id: 't2-ep2', title: 'T2 E2: La Urgencia de Elder', description: 'Un niño en riesgo inminente. La falta de agua potable.', youtubeId: '_dr9J-nxy2o', season: 'Temporada 2', location: 'La Guajira', tags: ['Agua Potable', 'Desnutrición Severa'], duration: '17:45' },
        { id: 't2-ep3', title: 'T2 E3: Esperanza en la Macuira', description: 'Nazaret y el bosque nublado. Soluciones reales: Banco de Hilos.', youtubeId: 'h-iNE9CJ42E', season: 'Temporada 2', location: 'La Guajira', tags: ['Soluciones', 'Hambre Oculta'], duration: '19:20' }
    ],

    // ESTADO
    state: {
        activeTab: 'home',
        searchQuery: '',
        activeTag: 'Todos'
    },

    // INICIALIZACIÓN
    init: function() {
        this.renderLayout();
        this.renderRouteMap();
        this.renderFilterTags();
        this.updateView();
        lucide.createIcons();
    },

    // RENDERIZADO DE LAYOUT
    renderLayout: function() {
        const appContainer = document.getElementById('app');
        if (!appContainer) return;

        const basePath = "https://abaco.org.co/tei/pages/paisajeshambre";

        appContainer.innerHTML = `
            <!-- NAVEGACIÓN -->
            <nav class="sticky top-0 z-30 bg-white shadow-sm border-b border-gray-100 py-4 relative">
                
                <!-- Logo -->
                <div class="absolute z-40 top-2 left-4 sm:left-8">
                    <img id="app-logo" src="${basePath}/image/Logo.svg" alt="Los Paisajes del Hambre Logo" 
                         class="h-32 cursor-pointer transition-transform duration-300 hover:scale-105" 
                         style="filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));"
                         onclick="app.setActiveTab('home')">
                </div>

                <div class="container mx-auto px-4 flex justify-end items-center">
                    <!-- Menú Escritorio -->
                    <div class="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
                        <button onclick="app.setActiveTab('home')" class="nav-link hover:text-purple transition" id="nav-home">Inicio</button>
                        <button onclick="app.setActiveTab('season1')" class="nav-link hover:text-purple transition" id="nav-season1">Temporada 1</button>
                        <button onclick="app.setActiveTab('season2')" class="nav-link hover:text-purple transition" id="nav-season2">Temporada 2</button>
                        <button onclick="app.setActiveTab('historias')" class="nav-link hover:text-purple transition" id="nav-historias">Historias</button>
                        
                        <!-- Buscador -->
                        <div class="relative group">
                            <input type="text" id="searchInput" placeholder="Buscar..." 
                                   class="app-search-input bg-gray-100 text-textDark placeholder-gray-400 rounded-full px-4 py-2 pl-10 focus:outline-none focus:ring-2 focus:ring-purple w-40 transition-all focus:w-60"
                                   onkeyup="app.handleSearch(this.value)">
                            <i data-lucide="search" class="app-search-icon absolute left-3 top-2.5 text-gray-400 w-4 h-4"></i>
                        </div>
                    </div>

                    <!-- Botón Menú Móvil -->
                    <button class="md:hidden text-gray-600" onclick="app.toggleMobileMenu()">
                        <i data-lucide="menu" class="w-7 h-7"></i>
                    </button>
                </div>

                <!-- Menú Móvil Desplegable -->
                <div id="mobileMenu" class="hidden md:hidden bg-white p-4 border-t space-y-4 shadow-lg absolute w-full z-20">
                    <button onclick="app.setActiveTab('home'); app.toggleMobileMenu()" class="block w-full text-left py-2 text-gray-600">Inicio</button>
                    <button onclick="app.setActiveTab('season1'); app.toggleMobileMenu()" class="block w-full text-left py-2 text-gray-600">Temporada 1</button>
                    <button onclick="app.setActiveTab('season2'); app.toggleMobileMenu()" class="block w-full text-left py-2 text-gray-600">Temporada 2</button>
                    <input type="text" placeholder="Buscar..." class="w-full bg-gray-100 p-2 rounded" onkeyup="app.handleSearch(this.value)">
                </div>
            </nav>
            
            ${this.getMainContentHTML(basePath)}
        `;
    },

    getMainContentHTML: function(basePath) {
        return `
            <!-- CONTENIDO PRINCIPAL -->
            <main class="flex-grow pt-16">

                <!-- VISTA HOME (Secciones Hero, Ruta, Overlay) -->
                <div id="homeView">
                    
                    <!-- Hero Section -->
                    <section class="py-12 md:py-20 bg-white overflow-hidden">
                        <div class="container mx-auto px-4">
                            <div class="flex flex-col md:flex-row items-center gap-12">
                                <!-- Texto -->
                                <div class="w-full md:w-1/2 space-y-6">
                                    <h1 class="text-4xl md:text-5xl font-bold text-purple leading-tight">La Paradoja de un País Biodiverso</h1>
                                    <div class="w-20 h-1.5 bg-lime rounded-full"></div>
                                    <p class="text-lg text-gray-600 leading-relaxed">
                                        <strong class="text-textDark">Los Paisajes del Hambre</strong> es la estrategia técnica y audiovisual de ABACO para visibilizar la realidad de la inseguridad alimentaria en Colombia.
                                    </p>
                                    <p class="text-gray-600 leading-relaxed">A través de un recorrido de 15.000 km en motocicleta, documentamos la yuxtaposición entre la belleza natural de nuestros paisajes y la cruda realidad del hambre.</p>
                                    
                                    <!-- Botones Trailers -->
                                    <div class="pt-4">
                                        <h3 class="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">Ver Tráileres Oficiales</h3>
                                        <div class="flex flex-col sm:flex-row gap-4">
                                                                                 <button onclick="app.playVideo('t1-trailer')" class="trailer-button flex-1 group flex items-center bg-gray-50 border border-gray-200 rounded-lg p-3 hover:shadow-md hover:border-orange transition duration-300">
                                                                                    <div class="w-12 h-12 bg-orange rounded-full flex items-center justify-center text-white mr-3 group-hover:scale-110 transition">
                                                                                        <i data-lucide="play" class="w-5 h-5 fill-current"></i>
                                                                                    </div>
                                                                                    <div class="text-left">
                                                                                        <span class="block text-xs text-orange font-bold uppercase">Temporada 1</span>
                                                                                        <span class="block text-textDark font-bold text-sm">El Recorrido</span>
                                                                                    </div>
                                                                                </button>
                                                                                <button onclick="app.playVideo('t2-trailer')" class="trailer-button flex-1 group flex items-center bg-gray-50 border border-gray-200 rounded-lg p-3 hover:shadow-md hover:border-teal transition duration-300">                                                <div class="w-12 h-12 bg-teal rounded-full flex items-center justify-center text-white mr-3 group-hover:scale-110 transition">
                                                    <i data-lucide="play" class="w-5 h-5 fill-current"></i>
                                                </div>
                                                <div class="text-left">
                                                    <span class="block text-xs text-teal font-bold uppercase">Temporada 2</span>
                                                    <span class="block text-textDark font-bold text-sm">La Guajira</span>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                
                                <!-- Imagen Hero -->
                                <div class="w-full md:w-1/2 relative">
                                    <div class="p-20">
                                        <img src="${basePath}/image/imagen1.png" alt="Niño alimentándose" class="w-full h-[350px] object-cover rounded-2xl shadow-xl z-10 relative">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <!-- Ruta del Hambre -->
                    <section class="py-20" style="background-image: linear-gradient(rgba(249, 250, 251, 0.9), rgba(249, 250, 251, 0.9)), url('${basePath}/image/Camino.png'); background-size: cover; background-position: center; background-repeat: no-repeat;">
                        <div class="container mx-auto px-4">
                            <div class="text-center mb-12">
                                <h2 class="text-3xl font-bold text-purple mb-2">La Ruta del Hambre</h2>
                                <div class="w-20 h-1 bg-orange mx-auto mb-4"></div>
                                <p class="text-gray-600 max-w-2xl mx-auto">Hemos recorrido 18 departamentos para documentar la verdad. Haz clic en una región para explorar sus historias.</p>
                            </div>
                            <div id="routeGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"></div>
                        </div>
                    </section>

                    <!-- Overlay Section (Explora Series) -->
                    <section class="relative py-24 bg-gray-900">
                        <div class="absolute inset-0 z-0">
                            <img src="https://images.unsplash.com/photo-1591189327425-3783c3e8bd63?q=80&w=2070&auto=format&fit=crop" alt="Fondo" class="w-full h-full object-cover opacity-40">
                            <div class="absolute inset-0 bg-gradient-to-r from-purple to-transparent opacity-80 mix-blend-multiply"></div>
                        </div>
                        <div class="container mx-auto px-4 relative z-10">
                            <div class="mb-12 border-l-4 border-lime pl-6">
                                <h2 class="text-3xl font-bold text-white mb-2">Series Documentales</h2>
                                <p class="text-gray-200 max-w-2xl">Profundiza en las temporadas completas y casos de estudio.</p>
                            </div>
                            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <!-- Card 1 -->
                                <div onclick="app.setActiveTab('season1')" class="group bg-black bg-opacity-60 backdrop-blur-sm rounded-lg border-t-4 border-orange hover:bg-opacity-80 transition cursor-pointer overflow-hidden">
                                    <img src="${basePath}/image/PosterT1.jpg" alt="Temporada 1 Poster" class="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300 series-card-img">
                                                                <div class="p-6">
                                                                    <h3 class="text-xl font-bold text-white mb-4 group-hover:text-orange transition">Temporada 1: El Recorrido</h3>
                                                                    <p class="text-gray-300 text-sm mb-6">La travesía inicial de 15.000 km cruzando 18 departamentos.</p>
                                                                    <span class="text-orange font-bold text-sm uppercase flex items-center">Ver episodios <i data-lucide="chevron-right" class="w-4 h-4 ml-1"></i></span>
                                                                </div>
                                                            </div>
                                                            <!-- Card 2 -->
                                                            <div onclick="app.setActiveTab('season2')" class="group bg-black bg-opacity-60 backdrop-blur-sm rounded-lg border-t-4 border-teal hover:bg-opacity-80 transition cursor-pointer overflow-hidden">
                                                                <img src="${basePath}/image/PosterT2.png" alt="Temporada 2 Poster" class="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300 series-card-img">
                                                                <div class="p-6">
                                                                    <h3 class="text-xl font-bold text-white mb-4 group-hover:text-teal transition">Temporada 2: La Guajira</h3>
                                                                    <p class="text-gray-300 text-sm mb-6">Inmersión en la crisis Wayúu. El desierto y la desnutrición.</p>
                                                                    <span class="text-teal font-bold text-sm uppercase flex items-center">Ver episodios <i data-lucide="chevron-right" class="w-4 h-4 ml-1"></i></span>
                                                                </div>
                                                            </div>
                                                            <!-- Card 3 -->
                                                            <div onclick="app.setActiveTab('historias')" class="group bg-black bg-opacity-60 backdrop-blur-sm rounded-lg border-t-4 border-pink hover:bg-opacity-80 transition cursor-pointer overflow-hidden">
                                                                <img src="${basePath}/image/posterSM.png" alt="Historias de Impacto Poster" class="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300 series-card-img">                                    <div class="p-6">
                                        <h3 class="text-xl font-bold text-white mb-4 group-hover:text-pink transition">Historias de Impacto</h3>
                                        <p class="text-gray-300 text-sm mb-6">Testimonios como el de Sofía, María y Erika.</p>
                                        <span class="text-pink font-bold text-sm uppercase flex items-center">Ver testimonios <i data-lucide="chevron-right" class="w-4 h-4 ml-1"></i></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
                <!-- Fin Home View -->

                <!-- SECCIÓN DE GRID DE VIDEOS (Compartida por Home y Tabs) -->
                <section id="videosSection" class="py-12 bg-white min-h-[500px]">
                    <div class="container mx-auto px-4">
                        <!-- Cabecera de Grid -->
                        <div class="flex flex-col md:flex-row justify-between items-end mb-8">
                            <div id="gridHeaderContainer" class="mb-4 md:mb-0">
                                <h2 id="gridTitle" class="text-2xl font-bold flex items-center text-textDark">
                                    <span id="gridTitleBar" class="w-2 h-8 mr-3 rounded bg-purple"></span>
                                    <span id="gridTitleText">Galería Completa</span>
                                </h2>
                                <p id="gridSubtitle" class="text-gray-600 mt-2 text-lg hidden">Explora los episodios.</p>
                            </div>
                            
                            <!-- Barra de Filtros (Tags) -->
                            <div class="flex overflow-x-auto pb-2 gap-2 max-w-full no-scrollbar items-center" id="filterBar">
                                <span class="text-sm font-bold text-gray-400 mr-2 flex items-center flex-shrink-0"><i data-lucide="filter" class="w-4 h-4 mr-1"></i> Filtros:</span>
                                <!-- Botones generados por JS -->
                            </div>
                        </div>

                        <!-- Contenedor de Videos -->
                        <div id="videoGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <!-- Los videos se inyectan aquí -->
                        </div>
                        
                        <!-- Mensaje Sin Resultados -->
                        <div id="noResults" class="hidden text-center py-12 bg-gray-50 rounded-lg">
                            <p class="text-gray-500">No se encontraron videos con los filtros seleccionados.</p>
                            <button onclick="app.resetFilters()" class="text-purple font-bold mt-2 hover:underline">Limpiar filtros</button>
                        </div>
                    </div>
                </section>

                <!-- CTA Split -->
                <section id="ctaSection" class="bg-gray-50 py-16 md:py-24">
                    <div class="container mx-auto px-4">
                        <div class="flex flex-col md:flex-row items-center bg-white rounded-2xl shadow-xl overflow-hidden">
                            <div class="w-full md:w-1/2 p-10 md:p-16 space-y-6">
                                <h2 class="text-3xl font-bold text-orange">¡Da un paso al frente!</h2>
                                <h3 class="text-xl font-bold text-purple">Sé parte de la solución</h3>
                                <div class="w-16 h-1 bg-teal"></div>
                                <p class="text-gray-600">Trabajamos inspirados por un propósito común: luchar contra la malnutrición en Colombia y construir un futuro donde cada niño tenga la oportunidad de crecer sano y fuerte.</p>
                                <a href="https://observatorio.abaco.org.co/dona_book/" target="_blank" rel="noopener noreferrer" class="inline-block bg-teal text-white px-8 py-3 rounded font-bold hover:bg-opacity-90 transition shadow-md">DONAR</a>
                            </div>
                            <div class="w-full md:w-1/2 h-80 md:h-auto relative">
                                <img src="https://images.unsplash.com/photo-1544985226-805afb24f5a3?q=80&w=2072&auto=format&fit=crop" alt="Niña sonriendo" class="absolute inset-0 w-full h-full object-cover">
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <!-- MODAL DE VIDEO -->
            <div id="videoModal" class="hidden fixed inset-0 z-[100] flex items-center justify-center bg-black bg-opacity-95 p-4 backdrop-blur-sm fade-in">
                <div class="bg-white w-full max-w-5xl rounded-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
                    <div class="flex justify-between items-center p-4 bg-white border-b border-gray-100">
                        <h3 id="modalTitle" class="font-bold text-lg text-purple truncate pr-4">Título del Video</h3>
                        <button onclick="app.closeModal()" class="hover:text-orange transition text-gray-500">
                            <i data-lucide="x" class="w-6 h-6"></i>
                        </button>
                    </div>
                    <div class="relative pt-[56.25%] bg-black">
                        <iframe id="modalIframe" class="absolute top-0 left-0 w-full h-full" src="" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        <div id="iframeWarning" class="hidden absolute inset-0 flex items-center justify-center bg-black bg-opacity-80 text-white p-4 text-center">
                            <div>
                                <p class="font-bold">No se pudo cargar el reproductor.</p>
                                <p class="text-sm mt-2">Revisa la consola (F12) para ver errores o bloqueos. Si usas extensiones de bloqueo, prueba en incógnito.</p>
                            </div>
                        </div>
                    </div>
                    <div class="p-8 bg-white overflow-y-auto">
                        <div class="flex gap-2 mb-4">
                            <span id="modalSeason" class="bg-orange text-white px-3 py-1 text-xs font-bold rounded-full">Temporada</span>
                            <div id="modalTags" class="flex gap-2"></div>
                        </div>
                        <p id="modalDesc" class="text-lg leading-relaxed text-gray-700 mb-6">Descripción...</p>
                        <div class="bg-[#f0f9fa] border-l-4 border-teal p-4 rounded-r">
                           <p class="text-sm text-[#006837]"><strong>Contexto:</strong> En Colombia, el hambre no es solo falta de comida, es falta de oportunidades y desarrollo cognitivo.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },

    // RENDERIZADO DE COMPONENTES
    renderRouteMap: function() {
        const container = document.getElementById('routeGrid');
        if (!container) return;
        container.innerHTML = this.locations.map(loc => `
            <div onclick="app.handleSearch('${loc.name}')" class="bg-white p-6 rounded-xl shadow-sm hover:shadow-xl transition cursor-pointer border border-gray-100 group relative overflow-hidden">
                <div class="absolute top-0 left-0 w-1 h-full bg-purple group-hover:bg-orange transition-colors"></div>
                <div class="flex justify-between items-start mb-4">
                    <div class="p-2 bg-gray-50 rounded-lg group-hover:bg-purple-50 transition">
                        <i data-lucide="map-pin" class="text-purple group-hover:text-orange transition w-6 h-6"></i>
                    </div>
                    <span class="text-xs font-bold text-gray-400 uppercase tracking-wide">${loc.count} Videos</span>
                </div>
                <h3 class="text-xl font-bold text-textDark mb-2 group-hover:text-purple transition">${loc.name}</h3>
                <p class="text-sm text-gray-500 line-clamp-2">${loc.description}</p>
                <div class="mt-4 flex items-center text-orange text-sm font-bold opacity-0 group-hover:opacity-100 transition transform translate-x-[-10px] group-hover:translate-x-0">
                    Ver historias <i data-lucide="chevron-right" class="w-4 h-4 ml-1"></i>
                </div>
            </div>
        `).join('');
    },

    renderFilterTags: function() {
        const container = document.getElementById('filterBar');
        if (!container) return;
        const btns = this.tags.map(tag => {
            const isActive = this.state.activeTag === tag;
            const classes = isActive 
                ? 'bg-purple text-white shadow-md' 
                : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200';
            return `<button onclick="app.setTag('${tag}')" class="whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition ${classes}">${tag}</button>`;
        }).join('');
        container.innerHTML = `<span class="text-sm font-bold text-gray-400 mr-2 flex items-center flex-shrink-0"><i data-lucide="filter" class="w-4 h-4 mr-1"></i> Filtros:</span>` + btns;
        lucide.createIcons();
    },

    renderVideoGrid: function(videos) {
        const container = document.getElementById('videoGrid');
        const noResults = document.getElementById('noResults');
        
        if (!container || !noResults) return;

        if (videos.length === 0) {
            container.innerHTML = '';
            noResults.classList.remove('hidden');
            return;
        }

        noResults.classList.add('hidden');
        
        // Determinar color de acento según tab
        let accentColor = this.colors.purple;
        if(this.state.activeTab === 'season1') accentColor = this.colors.orange;
        if(this.state.activeTab === 'season2') accentColor = this.colors.teal;
        if(this.state.activeTab === 'historias') accentColor = this.colors.pink;

        container.innerHTML = videos.map(video => `
            <div class="bg-white rounded-xl shadow-sm hover:shadow-xl transition duration-300 border border-gray-100 overflow-hidden group">
                <div class="relative pt-[56.25%] bg-gray-100 cursor-pointer" onclick="app.playVideo('${video.id}')">
                       <img src="https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg" 
                           onerror="this.onerror=null; this.src='https://img.youtube.com/vi/${video.youtubeId}/maxresdefault.jpg'; console.warn('Thumbnail failed for ${video.youtubeId} — tried hqdefault, falling back to maxresdefault');"
                           alt="${video.title}" 
                           class="absolute top-0 left-0 w-full h-full object-cover group-hover:scale-105 transition duration-500">
                    <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition flex items-center justify-center">
                        <div class="bg-white rounded-full p-3 shadow-lg transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition duration-300">
                            <i data-lucide="play" class="w-6 h-6 fill-current" style="color: ${accentColor}; fill: ${accentColor}"></i>
                        </div>
                    </div>
                    <span class="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">${video.duration}</span>
                </div>
                <div class="p-6">
                    <div class="flex gap-2 mb-2 flex-wrap">
                        ${video.tags.slice(0, 2).map(t => `<span class="text-[10px] uppercase font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">${t}</span>`).join('')}
                    </div>
                    <h3 class="font-bold text-lg text-textDark mb-2 leading-tight group-hover:text-purple transition">${video.title}</h3>
                    <p class="text-gray-500 text-sm line-clamp-2 mb-4">${video.description}</p>
                    <button onclick="app.playVideo('${video.id}')" class="text-sm font-bold uppercase tracking-wide flex items-center gap-1 transition" style="color: ${accentColor}">
                        Ver Video <i data-lucide="chevron-right" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `).join('');
        lucide.createIcons();
    },

    // LOGICA DE FILTRADO
    getFilteredVideos: function() {
        let filtered = this.videos;

        // 1. Filtrar por Tab
        if (this.state.activeTab === 'season1') {
            filtered = filtered.filter(v => v.season === 'Temporada 1' || v.id === 't1-trailer');
        } else if (this.state.activeTab === 'season2') {
            filtered = filtered.filter(v => v.season === 'Temporada 2' || v.id === 't2-trailer');
        } else if (this.state.activeTab === 'historias') {
            filtered = filtered.filter(v => v.season === 'Historias Clave');
        }

        // 2. Filtrar por Búsqueda
        if (this.state.searchQuery) {
            const q = this.state.searchQuery.toLowerCase();
            filtered = filtered.filter(v => 
                v.title.toLowerCase().includes(q) || 
                v.description.toLowerCase().includes(q) || 
                v.location.toLowerCase().includes(q) ||
                v.tags.some(tag => tag.toLowerCase().includes(q))
            );
        }

        // 3. Filtrar por Tag
        if (this.state.activeTag !== 'Todos') {
            filtered = filtered.filter(v => v.tags.includes(this.state.activeTag));
        }

        return filtered;
    },

    // ACCIONES
    updateView: function() {
        // Actualizar UI del Navbar
        document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('text-purple', 'font-bold'));
        const navId = 'nav-' + (this.state.activeTab === 'home' ? 'home' : this.state.activeTab);
        const navEl = document.getElementById(navId);
        if(navEl) navEl.classList.add('text-purple', 'font-bold');

        // Mostrar/Ocultar Home
        const homeView = document.getElementById('homeView');
        const ctaSection = document.getElementById('ctaSection');

        if (homeView && ctaSection) {
            if (this.state.activeTab === 'home' && !this.state.searchQuery) {
                homeView.classList.remove('hidden');
                ctaSection.classList.remove('hidden');
            } else {
                homeView.classList.add('hidden');
                // En tabs de temporadas ocultamos el CTA grande para enfocar en contenido
                if(this.state.activeTab !== 'home') ctaSection.classList.add('hidden');
            }
        }

        // Actualizar Títulos y Colores del Grid
        const titleText = document.getElementById('gridTitleText');
        const subtitle = document.getElementById('gridSubtitle');
        const bar = document.getElementById('gridTitleBar');
        
        if (titleText && subtitle && bar) {
            if (this.state.searchQuery) {
                titleText.textContent = `Resultados: "${this.state.searchQuery}"`;
                bar.className = "w-2 h-8 mr-3 rounded bg-purple";
                subtitle.textContent = "Videos encontrados";
                subtitle.classList.remove('hidden');
            } else {
                switch(this.state.activeTab) {
                    case 'home':
                        titleText.textContent = "Galería Completa";
                        bar.className = "w-2 h-8 mr-3 rounded bg-purple";
                        subtitle.classList.add('hidden');
                        break;
                    case 'season1':
                        titleText.textContent = "Temporada 1: El Recorrido";
                        bar.className = "w-2 h-8 mr-3 rounded bg-orange";
                        subtitle.textContent = "Explora los episodios de la primera travesía.";
                        subtitle.classList.remove('hidden');
                        break;
                    case 'season2':
                        titleText.textContent = "Temporada 2: La Guajira";
                        bar.className = "w-2 h-8 mr-3 rounded bg-teal";
                        subtitle.textContent = "Inmersión en la crisis humanitaria del desierto.";
                        subtitle.classList.remove('hidden');
                        break;
                    case 'historias':
                        titleText.textContent = "Historias de Impacto";
                        bar.className = "w-2 h-8 mr-3 rounded bg-pink";
                        subtitle.textContent = "Testimonios reales de la desnutrición.";
                        subtitle.classList.remove('hidden');
                        break;
                }
            }
        }

        // Renderizar Grid y Tags
        this.renderFilterTags();
        this.renderVideoGrid(this.getFilteredVideos());
    },

    setActiveTab: function(tab) {
        this.state.activeTab = tab;
        if (tab !== 'home') {
            this.state.searchQuery = ''; // Limpiar búsqueda al cambiar tabs principales
            this.state.activeTag = 'Todos';
        }
        this.updateView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    setTag: function(tag) {
        this.state.activeTag = tag;
        this.updateView();
    },

    handleSearch: function(query) {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            this.state.searchQuery = query;
            // Si busca algo y estamos en home, ocultamos el hero automáticamente vía updateView
            this.updateView();
            // Si hay búsqueda, scroll al grid
            if(query && this.state.activeTab === 'home') {
                const videosSection = document.getElementById('videosSection');
                if(videosSection) videosSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    },

    handleRegionSelect: function(regionName) {
        this.state.searchQuery = regionName; // Filtra por nombre de región
        this.state.activeTab = 'home'; // Mantiene en home
        const searchInput = document.getElementById('searchInput');
        if (searchInput) searchInput.value = regionName; // Rellena el input visual
        this.updateView();
        const videosSection = document.getElementById('videosSection');
        if(videosSection) videosSection.scrollIntoView({ behavior: 'smooth' });
    },

    resetFilters: function() {
        this.state.searchQuery = '';
        this.state.activeTag = 'Todos';
        const searchInput = document.getElementById('searchInput');
        if(searchInput) searchInput.value = '';
        this.updateView();
    },

    playVideo: function(videoId) {
        const video = this.videos.find(v => v.id === videoId);
        if (!video) return;
        console.info('playVideo called for', videoId, 'youtubeId=', video.youtubeId);

        const modalTitle = document.getElementById('modalTitle');
        const iframe = document.getElementById('modalIframe');
        const warning = document.getElementById('iframeWarning');
        
        if (!modalTitle || !iframe || !warning) return;

        modalTitle.textContent = video.title;
        // Reset warning and src
        warning.classList.add('hidden');
        iframe.src = '';

        // Attach onload handler to detect successful load
        iframe.onload = function() {
            console.info('iframe loaded for', video.youtubeId);
            warning.classList.add('hidden');
        };

        // Set a timeout to show warning if iframe doesn't load quickly
        const loadTimeout = setTimeout(function() {
            // If iframe still has empty src or did not trigger onload, show warning
            console.warn('iframe may be blocked or loading slowly for', video.youtubeId);
            warning.classList.remove('hidden');
        }, 8000);

        // Set the src last to start loading
        iframe.src = `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`;

        const modalSeason = document.getElementById('modalSeason');
        if (modalSeason) modalSeason.textContent = video.season;
        
        const modalDesc = document.getElementById('modalDesc');
        if (modalDesc) modalDesc.textContent = video.description;
        
        const tagsContainer = document.getElementById('modalTags');
        if (tagsContainer) {
            tagsContainer.innerHTML = video.tags.map(t => `<span class="bg-gray-100 text-gray-600 px-3 py-1 text-xs font-bold rounded-full">${t}</span>`).join('');
        }

        const modal = document.getElementById('videoModal');
        if (modal) modal.classList.remove('hidden');
    },

    closeModal: function() {
        const modal = document.getElementById('videoModal');
        const iframe = document.getElementById('modalIframe');
        if (modal && iframe) {
            modal.classList.add('hidden');
            iframe.src = '';
        }
    },

    toggleMobileMenu: function() {
        const menu = document.getElementById('mobileMenu');
        if(menu) menu.classList.toggle('hidden');
    }
};

// Iniciar Aplicación
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});