const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version',
};

// Mots-clés de recherche pour les actualités béninoises et ouest-africaines
const SEARCH_QUERIES = [
  "actualités Bénin aujourd'hui",
  "news Bénin politique économie 2025",
  "actualités Cotonou Abomey-Calavi",
  "Bénin élections gouvernement",
  "actualités Togo Nigeria Ghana Afrique Ouest",
  "actualités CEDEAO sous-région",
  "sport football Bénin Afrique",
  "économie investissement Bénin Afrique Ouest",
  "société culture Bénin",
  "santé technologie Bénin Afrique",
];

// Mapping des mots-clés vers les catégories
function detectCategory(title: string, description: string): string {
  const text = (title + ' ' + description).toLowerCase();
  if (/\b(politique|gouvernement|élection|président|ministre|parlement|assemblée|sénat|parti|vote|democratic)\b/.test(text)) return 'politique';
  if (/\b(économie|économique|finance|budget|investissement|marché|commerce|bourse|pib|croissance|entreprise|startup)\b/.test(text)) return 'economie';
  if (/\b(sport|football|basket|rugby|athlétisme|jeux|olympique|coupe|championnat|liga|ligue|match|tournoi)\b/.test(text)) return 'sport';
  if (/\b(cedeao|uemoa|nigeria|ghana|togo|côte d'ivoire|sénégal|mali|niger|burkina|sous-région|international|afrique)\b/.test(text)) return 'international';
  if (/\b(santé|médecin|hôpital|maladie|vaccin|covid|épidémie|médicament|sante)\b/.test(text)) return 'sante';
  if (/\b(technologie|tech|numérique|internet|smartphone|intelligence artificielle|digital|innovation|startup)\b/.test(text)) return 'technologie';
  if (/\b(culture|art|musique|cinéma|théâtre|festival|danse|patrimoine|tradition)\b/.test(text)) return 'culture';
  if (/\b(société|social|communauté|famille|éducation|école|université|jeunesse|femme|genre)\b/.test(text)) return 'societe';
  return 'societe';
}

// Mapping des régions
function detectRegion(title: string, description: string, url: string): string {
  const text = (title + ' ' + description + ' ' + url).toLowerCase();
  if (/\b(bénin|benin|cotonou|abomey|porto-novo|parakou|natitingou|ouidah|bohicon)\b/.test(text)) return 'benin';
  if (/\b(togo|lomé|lome)\b/.test(text)) return 'togo';
  if (/\b(nigeria|lagos|abuja|ibadan)\b/.test(text)) return 'nigeria';
  if (/\b(ghana|accra|kumasi)\b/.test(text)) return 'ghana';
  if (/\b(côte d'ivoire|cote d'ivoire|abidjan|yamoussoukro)\b/.test(text)) return 'cote-divoire';
  if (/\b(sénégal|senegal|dakar)\b/.test(text)) return 'senegal';
  if (/\b(burkina|ouagadougou)\b/.test(text)) return 'burkina-faso';
  if (/\b(mali|bamako)\b/.test(text)) return 'mali';
  if (/\b(niger|niamey)\b/.test(text)) return 'niger';
  return 'benin'; // Par défaut : Bénin
}

// Extraire des tags pertinents
function extractTags(title: string, description: string): string[] {
  const tags: string[] = [];
  const text = (title + ' ' + description).toLowerCase();
  
  const tagKeywords = [
    'bénin', 'politique', 'économie', 'sport', 'santé', 'éducation',
    'cedeao', 'uemoa', 'afrique', 'togo', 'nigeria', 'ghana',
    'gouvernement', 'élection', 'football', 'investissement', 'technologie',
  ];
  
  for (const keyword of tagKeywords) {
    if (text.includes(keyword)) tags.push(keyword);
    if (tags.length >= 5) break;
  }
  
  return tags;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get('FIRECRAWL_API_KEY');
    if (!apiKey) {
      return new Response(
        JSON.stringify({ success: false, error: 'FIRECRAWL_API_KEY non configuré' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    
    if (!supabaseUrl || !supabaseKey) {
      return new Response(
        JSON.stringify({ success: false, error: 'Variables Supabase manquantes' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Lecture du body pour les options (query spécifique ou toutes les queries)
    let body: { query?: string; maxArticles?: number } = {};
    try {
      if (req.body) {
        body = await req.json();
      }
    } catch (_) { /* ignore */ }

    const queriesToRun = body.query
      ? [body.query]
      : SEARCH_QUERIES.slice(0, 5); // Limiter à 5 queries par appel pour les quotas

    const maxArticles = body.maxArticles || 30;
    const articlesInserted: string[] = [];
    const errors: string[] = [];

    // Récupérer les URLs déjà en base pour éviter les doublons
    const existingRes = await fetch(
      `${supabaseUrl}/rest/v1/articles?select=source_url&limit=500`,
      {
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
        },
      }
    );
    const existingData = await existingRes.json();
    const existingUrls = new Set<string>(
      Array.isArray(existingData) ? existingData.map((a: { source_url: string }) => a.source_url) : []
    );

    // Date limite : 48 heures
    const cutoffDate = new Date();
    cutoffDate.setHours(cutoffDate.getHours() - 48);

    for (const query of queriesToRun) {
      if (articlesInserted.length >= maxArticles) break;

      console.log(`Recherche: "${query}"`);

      try {
        // Recherche via Firecrawl Search API
        const searchRes = await fetch('https://api.firecrawl.dev/v1/search', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            query,
            limit: 8,
            lang: 'fr',
            country: 'BJ',
            tbs: 'qdr:d', // Dernières 24h
            scrapeOptions: {
              formats: ['markdown'],
            },
          }),
        });

        if (!searchRes.ok) {
          const errText = await searchRes.text();
          console.error(`Erreur search "${query}": ${errText}`);
          errors.push(`Query "${query}": ${searchRes.status}`);
          continue;
        }

        const searchData = await searchRes.json();
        const results = searchData.data || [];

        for (const result of results) {
          if (articlesInserted.length >= maxArticles) break;

          const url = result.url;
          if (!url || existingUrls.has(url)) continue;

          // Filtres basiques : ignorer les réseaux sociaux et vidéos pures
          if (/\b(twitter\.com|facebook\.com|instagram\.com|tiktok\.com|youtube\.com|reddit\.com)\b/.test(url)) continue;

          const title = result.title || '';
          const description = result.description || result.markdown?.slice(0, 300) || '';

          if (!title || title.length < 10) continue;

          const category = detectCategory(title, description);
          const region = detectRegion(title, description, url);
          const tags = extractTags(title, description);

          // Extraire le nom de la source depuis l'URL
          let sourceName = 'Actualités Web';
          try {
            const urlObj = new URL(url);
            sourceName = urlObj.hostname.replace('www.', '');
          } catch (_) { /* ignore */ }

          const article = {
            title: title.slice(0, 500),
            summary: description.slice(0, 800) || null,
            content: result.markdown?.slice(0, 5000) || null,
            source_url: url,
            source_name: sourceName,
            category,
            region,
            tags,
            published_at: new Date().toISOString(),
            is_featured: false,
            is_moderated: true,
            view_count: 0,
            share_count: 0,
          };

          // Insertion dans Supabase
          const insertRes = await fetch(
            `${supabaseUrl}/rest/v1/articles`,
            {
              method: 'POST',
              headers: {
                'apikey': supabaseKey,
                'Authorization': `Bearer ${supabaseKey}`,
                'Content-Type': 'application/json',
                'Prefer': 'return=minimal',
              },
              body: JSON.stringify(article),
            }
          );

          if (insertRes.ok) {
            articlesInserted.push(url);
            existingUrls.add(url);
            console.log(`✅ Inséré: ${title.slice(0, 60)}`);
          } else {
            const err = await insertRes.text();
            console.error(`❌ Insert failed for ${url}: ${err}`);
          }
        }
      } catch (queryError) {
        const msg = queryError instanceof Error ? queryError.message : String(queryError);
        console.error(`Erreur pour query "${query}": ${msg}`);
        errors.push(msg);
      }
    }

    // Mise à jour des tendances
    if (articlesInserted.length > 0) {
      await updateTrending(supabaseUrl, supabaseKey);
    }

    return new Response(
      JSON.stringify({
        success: true,
        articlesInserted: articlesInserted.length,
        errors: errors.length > 0 ? errors : undefined,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    const msg = error instanceof Error ? error.message : 'Erreur inconnue';
    console.error('Erreur globale:', msg);
    return new Response(
      JSON.stringify({ success: false, error: msg }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function updateTrending(supabaseUrl: string, supabaseKey: string) {
  // Récupérer les articles des dernières 48h pour extraire les tendances
  const yesterday = new Date();
  yesterday.setHours(yesterday.getHours() - 48);

  const res = await fetch(
    `${supabaseUrl}/rest/v1/articles?select=title,category&published_at=gte.${yesterday.toISOString()}&limit=100`,
    {
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
      },
    }
  );

  if (!res.ok) return;

  const articles = await res.json();
  const keywordCounts: Record<string, { count: number; category: string }> = {};

  const stopWords = new Set(['les', 'des', 'une', 'que', 'qui', 'dans', 'pour', 'sur', 'avec', 'par', 'est', 'sont', 'aux', 'du', 'de', 'le', 'la', 'et', 'en', 'au', 'un', 'sa', 'se', 'ce', 'il', 'ils', 'elle', 'elles', 'nous', 'vous', 'leur', 'leur', 'ans']);

  for (const article of articles) {
    const words = article.title
      .toLowerCase()
      .replace(/[^a-zàâéèêëîïôùûüæœç\s'-]/g, ' ')
      .split(/\s+/)
      .filter((w: string) => w.length > 4 && !stopWords.has(w));

    for (const word of words) {
      if (!keywordCounts[word]) {
        keywordCounts[word] = { count: 0, category: article.category };
      }
      keywordCounts[word].count++;
    }
  }

  // Garder les 15 meilleurs
  const topKeywords = Object.entries(keywordCounts)
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, 15);

  const today = new Date().toISOString().split('T')[0];

  // Supprimer les tendances d'aujourd'hui
  await fetch(
    `${supabaseUrl}/rest/v1/trending_keywords?date=eq.${today}`,
    {
      method: 'DELETE',
      headers: {
        'apikey': supabaseKey,
        'Authorization': `Bearer ${supabaseKey}`,
      },
    }
  );

  // Insérer les nouvelles tendances
  if (topKeywords.length > 0) {
    const rows = topKeywords.map(([keyword, { count, category }]) => ({
      keyword,
      count,
      category,
      date: today,
    }));

    await fetch(
      `${supabaseUrl}/rest/v1/trending_keywords`,
      {
        method: 'POST',
        headers: {
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal',
        },
        body: JSON.stringify(rows),
      }
    );
  }
}
