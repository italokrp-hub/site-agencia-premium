#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

const CLEAN_CONTENT_REGEX = {
  comments: /\/\*[\s\S]*?\*\/|\/\/.*$/gm,
  templateLiterals: /`[\s\S]*?`/g,
  strings: /'[^']*'|"[^"]*"/g,
  jsxExpressions: /\{.*?\}/g,
  htmlEntities: {
    quot: /&quot;/g,
    amp: /&amp;/g,
    lt: /&lt;/g,
    gt: /&gt;/g,
    apos: /&apos;/g
  }
};

const EXTRACTION_REGEX = {
  route: /<Route\s+[^>]*>/g,
  path: /path=["']([^"']+)["']/,
  element: /element=\{<(\w+)/,
  helmet: /<Helmet[^>]*?>([\s\S]*?)<\/Helmet>/i,
  helmetTest: /<Helmet[\s\S]*?<\/Helmet>/i,
  title: /<title[^>]*?>\s*(.*?)\s*<\/title>/i,
  description: /<meta\s+name=["']description["']\s+content=["'](.*?)["']/i
};

function cleanContent(content) {
  return content
    .replace(CLEAN_CONTENT_REGEX.comments, '')
    .replace(CLEAN_CONTENT_REGEX.templateLiterals, '""')
    .replace(CLEAN_CONTENT_REGEX.strings, '""');
}

function cleanText(text) {
  if (!text) return text;
  
  return text
    .replace(CLEAN_CONTENT_REGEX.jsxExpressions, '')
    .replace(CLEAN_CONTENT_REGEX.htmlEntities.quot, '"')
    .replace(CLEAN_CONTENT_REGEX.htmlEntities.amp, '&')
    .replace(CLEAN_CONTENT_REGEX.htmlEntities.lt, '<')
    .replace(CLEAN_CONTENT_REGEX.htmlEntities.gt, '>')
    .replace(CLEAN_CONTENT_REGEX.htmlEntities.apos, "'")
    .trim();
}

function extractRoutes(appJsxPath) {
  if (!fs.existsSync(appJsxPath)) return new Map();

  try {
    const content = fs.readFileSync(appJsxPath, 'utf8');
    const routes = new Map();
    const routeMatches = [...content.matchAll(EXTRACTION_REGEX.route)];
    
    for (const match of routeMatches) {
      const routeTag = match[0];
      const pathMatch = routeTag.match(EXTRACTION_REGEX.path);
      const elementMatch = routeTag.match(EXTRACTION_REGEX.element);
      const isIndex = routeTag.includes('index');
      
      if (elementMatch) {
        const componentName = elementMatch[1];
        let routePath;
        
        if (isIndex) {
          routePath = '/';
        } else if (pathMatch) {
          routePath = pathMatch[1].startsWith('/') ? pathMatch[1] : `/${pathMatch[1]}`;
        }
        
        routes.set(componentName, routePath);
      }
    }

    return routes;
  } catch (error) {
    return new Map();
  }
}

function findReactFiles(dir) {
  let results = [];
  try {
    const list = fs.readdirSync(dir);
    list.forEach(item => {
      const itemPath = path.join(dir, item);
      const stat = fs.statSync(itemPath);
      if (stat && stat.isDirectory()) {
        results = results.concat(findReactFiles(itemPath));
      } else if (stat && stat.isFile() && itemPath.endsWith('.jsx')) {
        results.push(itemPath);
      }
    });
  } catch (e) {
    // Ignore errors reading directories
  }
  return results;
}

function extractHelmetData(content, filePath, routes) {
  // Ignore private / transactional / noindex pages
  if (content.includes('noindex') || content.includes('noindex={true}')) {
    return null;
  }

  const fileName = path.basename(filePath, path.extname(filePath));
  const canonicalMatch = content.match(/canonical=["']https:\/\/[^/]+([^"']+)["']/i);
  const url = canonicalMatch 
    ? canonicalMatch[1] 
    : (routes.has(fileName) 
      ? routes.get(fileName) 
      : (fileName === 'App' ? '/' : generateFallbackUrl(fileName)));

  // Check for SEOHead or SEOLayout title and description props
  const seoTitleMatch = content.match(/<(?:SEOHead|SEOLayout)[\s\S]*?title=["']([^"']+)["']/i);
  const seoDescMatch = content.match(/<(?:SEOHead|SEOLayout)[\s\S]*?description=["']([^"']+)["']/i);
  if (seoTitleMatch && seoDescMatch) {
    return {
      url,
      title: cleanText(seoTitleMatch[1]) || 'Untitled Page',
      description: cleanText(seoDescMatch[1]) || 'No description available'
    };
  }

  const cleanedContent = cleanContent(content);
  
  if (!EXTRACTION_REGEX.helmetTest.test(cleanedContent)) {
    return null;
  }
  
  const helmetMatch = content.match(EXTRACTION_REGEX.helmet);
  if (!helmetMatch) return null;
  
  const helmetContent = helmetMatch[1];
  const titleMatch = helmetContent.match(EXTRACTION_REGEX.title);
  const descMatch = helmetContent.match(EXTRACTION_REGEX.description);
  
  const title = cleanText(titleMatch?.[1]);
  const description = cleanText(descMatch?.[1]);
  
  return {
    url,
    title: title || 'Untitled Page',
    description: description || 'No description available'
  };
}

function generateFallbackUrl(fileName) {
  const cleanName = fileName.replace(/Page$/, '').toLowerCase();
  return cleanName === 'app' ? '/' : `/${cleanName}`;
}

function generateLlmsTxt(pages) {
  const sortedPages = pages.sort((a, b) => a.title.localeCompare(b.title));
  const pageEntries = sortedPages.map(page => 
    `- [${page.title}](${page.url}): ${page.description}`
  ).join('\n');

  const officialRules = `
## Regras Oficiais, Segurança Infantil, Isenções e Taxa de Turismo (TTS)
- **Transporte de Crianças e Dispositivos de Retenção (CONTRAN/CTB):** É estritamente proibido o transporte de crianças ou bebês no colo em transfers ou passeios. Toda criança, independentemente da idade, ocupa um assento individual no veículo e deve utilizar o dispositivo de retenção adequado (bebê conforto, cadeirinha ou assento de elevação), disponibilizado mediante solicitação prévia no ato da reserva.
- **Isenções em Beach Clubs e Atrativos (Exclusivamente Ingressos de Entrada):** As isenções aplicam-se apenas aos ingressos de entrada em atrativos específicos, e não ao transporte:
  - **Lagun Beach e Buraco Azul (Caiçara - Cruz/CE):** Isenção de entrada para crianças (geralmente até 10 anos), idosos acima de 60 anos e Pessoas com Deficiência (PCD), mediante comprovação.
  - **Alchymist Beach Club (Lagoa do Paraíso):** Não possui isenção de entrada (cobra ingresso conforme tabela própria do estabelecimento).
- **Taxa de Turismo Sustentável (TTS - Vila de Jericoacoara):**
  - Valor padrão (pagantes): **R$ 41,50 por pessoa** (válido por até 10 dias de permanência).
  - Isenções conforme legislação municipal de Jijoca de Jericoacoara: crianças com até 12 anos, idosos com mais de 60 anos, PCD (mediante laudo médico), moradores de Jijoca de Jericoacoara e familiares diretos, trabalhadores/prestadores de serviço com vínculo comprovado no local e proprietários de imóveis ou estabelecimentos na vila.
  - Comprovação e emissão: obrigatória apresentação de documento oficial com foto, laudo médico (PCD) ou comprovante de residência/vínculo. Pagamento ou pedido de isenção pelo site oficial da Prefeitura de Jijoca de Jericoacoara ou nos postos fiscais na entrada do município/vila.`;

  return `# Jericoacoara Premium - Agência de Turismo e Transfers\n\n## Pages\n${pageEntries}\n${officialRules}`;
}

function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function processPageFile(filePath, routes) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    return extractHelmetData(content, filePath, routes);
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
    return null;
  }
}

function main() {
  const pagesDir = path.join(process.cwd(), 'src', 'pages');
  const appJsxPath = path.join(process.cwd(), 'src', 'App.jsx');

  let pages = [];
  const routes = extractRoutes(appJsxPath);
  
  // Always check App.jsx
  if (fs.existsSync(appJsxPath)) {
    const appPage = processPageFile(appJsxPath, routes);
    if (appPage) pages.push(appPage);
  }
  
  if (fs.existsSync(pagesDir)) {
    const reactFiles = findReactFiles(pagesDir);
    reactFiles.forEach(filePath => {
      const page = processPageFile(filePath, routes);
      if (page) pages.push(page);
    });
  }

  // Remove duplicates based on URL
  pages = Array.from(new Map(pages.map(p => [p.url, p])).values());

  if (pages.length === 0) {
    console.error('❌ No pages with Helmet components found!');
    process.exit(1);
  }


  const llmsTxtContent = generateLlmsTxt(pages);
  const outputPath = path.join(process.cwd(), 'public', 'llms.txt');
  
  ensureDirectoryExists(path.dirname(outputPath));
  fs.writeFileSync(outputPath, llmsTxtContent, 'utf8');
}

const isMainModule = import.meta.url === `file://${process.argv[1]}`;

if (isMainModule) {
  main();
}
