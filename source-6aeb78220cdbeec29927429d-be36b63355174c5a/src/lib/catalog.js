import { api } from "./api";

// Marcas exibidas no site enquanto a API (/api/brands) não existe ou está vazia.
// Quando houver marcas cadastradas no painel, elas passam a ter prioridade.
// Os logos ficam em /public/brands.
export const FALLBACK_BRANDS = [
  { id: "fc-materiais-eletricos", name: "F.C. Materiais Elétricos", image_url: "/brands/fc-materiais-eletricos.jpg" },
  { id: "merconplas", name: "Merconplas", image_url: "/brands/merconplas.jpg" },
  { id: "alianca", name: "Aliança", image_url: "/brands/alianca.jpg" },
  { id: "amilplast", name: "Amilplast Variedades", image_url: "/brands/amilplast.jpg" },
  { id: "allmix", name: "Allmix Utilidades", image_url: "/brands/allmix.jpg" },
  { id: "interponte", name: "Interponte", image_url: "/brands/interponte.jpg" },
  { id: "face-beautiful", name: "Face Beautiful Profissional", image_url: "/brands/face-beautiful.jpg" },
  { id: "rio-tijucas", name: "Rio Tijucas", image_url: "/brands/rio-tijucas.jpg" },
].map((b, i) => ({ description: "", category_id: "", catalog_url: "", featured: true, order: i + 1, ...b }));

// Categorias exibidas no site enquanto a API (/api/categories) não existe ou está vazia.
export const FALLBACK_CATEGORIES = [
  { id: "utilidades-domesticas", name: "Utilidades Domésticas" },
  { id: "papelaria", name: "Papelaria" },
  { id: "brinquedos-e-pelucias", name: "Brinquedos e Pelúcias" },
  { id: "linha-pet", name: "Linha Pet" },
  { id: "presentes-e-decoracao", name: "Presentes e Decoração" },
  { id: "cosmeticos-e-maquiagens", name: "Cosméticos e Maquiagens" },
  { id: "outros-produtos", name: "Outros Produtos" },
].map((c, i) => ({ description: "", image_url: "", order: i + 1, ...c }));

export async function fetchCategories() {
  try {
    const { data } = await api.get("/categories");
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {
    // API indisponível: segue para a lista local
  }
  return FALLBACK_CATEGORIES;
}

// Nunca rejeita: usa a API quando ela devolve uma lista com marcas; senão, a lista acima.
export async function fetchBrands() {
  try {
    const { data } = await api.get("/brands");
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {
    // API indisponível: segue para a lista local
  }
  return FALLBACK_BRANDS;
}

// Produtos de vitrine (fotos do catálogo Merconplas 2026), exibidos enquanto a API (/api/products) não existe ou está vazia.
// As fotos ficam em /public/products. Preços e condições: sempre sob consulta.
export const FALLBACK_PRODUCTS = [
  { id: "bacias-com-alca", name: "Bacias com alça", line: "Bacias", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/bacias-com-alca.webp", description: "", featured: false, order: 1 },
  { id: "bacias-premium", name: "Bacias premium", line: "Bacias", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/bacias-premium.webp", description: "", featured: false, order: 2 },
  { id: "baldes-com-alca", name: "Baldes com alça", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-com-alca.webp", description: "", featured: false, order: 3 },
  { id: "baldes-coloridos", name: "Baldes coloridos", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-coloridos.webp", description: "", featured: false, order: 4 },
  { id: "baldes-frisados", name: "Baldes frisados", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-frisados.webp", description: "", featured: false, order: 5 },
  { id: "baldes-com-tampa", name: "Baldes com tampa", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-com-tampa.webp", description: "", featured: false, order: 6 },
  { id: "cestos-telados-com-tampa", name: "Cestos telados com tampa", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cestos-telados-com-tampa.webp", description: "", featured: false, order: 7 },
  { id: "cestos-telados", name: "Cestos telados", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cestos-telados.webp", description: "", featured: false, order: 8 },
  { id: "cesto-retangular-com-tampa", name: "Cesto telado retangular", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cesto-retangular-com-tampa.webp", description: "", featured: false, order: 9 },
  { id: "cestos-com-tampa", name: "Cestos com tampa", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cestos-com-tampa.webp", description: "", featured: false, order: 10 },
  { id: "lixeiras-teladas", name: "Lixeiras teladas", line: "Lixeiras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/lixeiras-teladas.webp", description: "", featured: false, order: 11 },
  { id: "lixeira-com-pedal", name: "Lixeiras com pedal", line: "Lixeiras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/lixeira-com-pedal.webp", description: "", featured: false, order: 12 },
  { id: "lixeiras-pedal-coloridas", name: "Lixeiras com pedal coloridas", line: "Lixeiras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/lixeiras-pedal-coloridas.webp", description: "", featured: false, order: 13 },
  { id: "caixas-para-verduras", name: "Caixas para verduras", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/caixas-para-verduras.webp", description: "", featured: false, order: 14 },
  { id: "pazinhas", name: "Pazinhas", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/pazinhas.webp", description: "", featured: false, order: 15 },
  { id: "cabides", name: "Cabides", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cabides.webp", description: "", featured: false, order: 16 },
  { id: "tabuas-de-corte", name: "Tábuas de corte", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/tabuas-de-corte.webp", description: "", featured: false, order: 17 },
  { id: "travessas-multiuso", name: "Travessas multiuso", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/travessas-multiuso.webp", description: "", featured: false, order: 18 },
  { id: "canecas", name: "Canecas", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/canecas.webp", description: "", featured: false, order: 19 },
  { id: "jarras-com-tampa", name: "Jarras com tampa", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/jarras-com-tampa.webp", description: "", featured: false, order: 20 },
  { id: "jarra-com-espremedor", name: "Jarra com espremedor", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/jarra-com-espremedor.webp", description: "", featured: false, order: 21 },
  { id: "jarras-transparentes", name: "Jarras transparentes", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/jarras-transparentes.webp", description: "", featured: false, order: 22 },
  { id: "escorredores-de-loucas", name: "Escorredores de louças", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/escorredores-de-loucas.webp", description: "", featured: false, order: 23 },
  { id: "cobre-tudo", name: "Cobre tudo", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cobre-tudo.webp", description: "", featured: false, order: 24 },
  { id: "potes-para-mantimentos", name: "Potes para mantimentos", line: "Potes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/potes-para-mantimentos.webp", description: "", featured: false, order: 25 },
  { id: "potes-redondos-com-tampa", name: "Potes redondos com tampa", line: "Potes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/potes-redondos-com-tampa.webp", description: "", featured: false, order: 26 },
  { id: "caixas-organizadoras", name: "Caixas organizadoras", line: "Caixas organizadoras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/caixas-organizadoras.webp", description: "", featured: false, order: 27 },
  { id: "poltronas-infantis", name: "Poltronas infantis", line: "Infantil", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/poltronas-infantis.webp", description: "", featured: false, order: 28 },
  { id: "mesas-infantis", name: "Mesas infantis", line: "Infantil", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/mesas-infantis.webp", description: "", featured: false, order: 29 },
  { id: "banheiras-infantis", name: "Banheiras infantis", line: "Infantil", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/banheiras-infantis.webp", description: "", featured: false, order: 30 },
  { id: "poltronas", name: "Poltronas", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/poltronas.webp", description: "", featured: false, order: 31 },
  { id: "cadeiras", name: "Cadeiras", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cadeiras.webp", description: "", featured: false, order: 32 },
  { id: "banquetas", name: "Banquetas", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/banquetas.webp", description: "", featured: false, order: 33 },
  { id: "cadeiras-design", name: "Cadeiras design", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cadeiras-design.webp", description: "", featured: false, order: 34 },
  { id: "vasos-redondos", name: "Vasos redondos", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/vasos-redondos.webp", description: "", featured: false, order: 35 },
  { id: "pratos-para-vaso", name: "Pratos para vaso", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/pratos-para-vaso.webp", description: "", featured: false, order: 36 },
  { id: "vasos-de-parede", name: "Vasos de parede", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/vasos-de-parede.webp", description: "", featured: false, order: 37 },
  { id: "vasos-quadrados", name: "Vasos quadrados", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/vasos-quadrados.webp", description: "", featured: false, order: 38 },
];

export const PRODUCT_LINES = ["Bacias", "Baldes", "Cestos", "Lixeiras", "Utilidades", "Utensílios", "Potes", "Caixas organizadoras", "Infantil", "Móveis", "Jardinagem"];

// Nunca rejeita: usa a API quando ela devolve produtos; senão, filtra a vitrine local.
export async function fetchProducts({ q = "", brand_id = "", category_id = "" } = {}) {
  try {
    const params = {};
    if (q) params.q = q;
    if (brand_id) params.brand_id = brand_id;
    if (category_id) params.category_id = category_id;
    const { data } = await api.get("/products", { params });
    if (Array.isArray(data) && data.length > 0) return data;
  } catch {
    // API indisponível: segue para a vitrine local
  }
  const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const term = norm(q);
  return FALLBACK_PRODUCTS.filter((p) =>
    (!brand_id || p.brand_id === brand_id) &&
    (!category_id || p.category_id === category_id) &&
    (!term || norm(`${p.name} ${p.line}`).includes(term)));
}
