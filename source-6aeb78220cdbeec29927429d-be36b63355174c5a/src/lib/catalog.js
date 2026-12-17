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

// Produtos de vitrine (fotos dos catálogos das marcas representadas), exibidos enquanto a API (/api/products) não existe ou está vazia.
// As fotos ficam em /public/products. Preços e condições: sempre sob consulta.
export const FALLBACK_PRODUCTS = [
  { id: "bacias-com-alca", name: "Bacias com alça", line: "Bacias", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/bacias-com-alca.webp", description: "", featured: false, order: 1 },
  { id: "allmix-panelas-ceramica", name: "Conjunto de panelas com revestimento cerâmico", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-panelas-ceramica.webp", description: "", featured: false, order: 2 },
  { id: "amilplast-tabuas-multiuso", name: "Tábuas multiuso coloridas", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-tabuas-multiuso.webp", description: "", featured: false, order: 3 },
  { id: "rio-tijucas-baleiro-vidro", name: "Baleiro de vidro com tampa", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-baleiro-vidro.webp", description: "", featured: false, order: 4 },
  { id: "interponte-girassol", name: "Enfeites de girassol", line: "", brand_id: "interponte", category_id: "presentes-e-decoracao", image_url: "/products/interponte-girassol.webp", description: "", featured: false, order: 5 },
  { id: "alianca-boleira-vermelha", name: "Boleiras", line: "", brand_id: "alianca", category_id: "utilidades-domesticas", image_url: "/products/alianca-boleira-vermelha.webp", description: "", featured: false, order: 6 },
  { id: "bacias-premium", name: "Bacias premium", line: "Bacias", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/bacias-premium.webp", description: "", featured: false, order: 7 },
  { id: "allmix-frigideiras", name: "Frigideiras antiaderentes", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-frigideiras.webp", description: "", featured: false, order: 8 },
  { id: "amilplast-peneira-vermelha", name: "Peneira plástica", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-peneira-vermelha.webp", description: "", featured: false, order: 9 },
  { id: "rio-tijucas-aplicador-temperos", name: "Aplicador de temperos", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-aplicador-temperos.webp", description: "", featured: false, order: 10 },
  { id: "interponte-espantalhos", name: "Enfeites de espantalho", line: "", brand_id: "interponte", category_id: "presentes-e-decoracao", image_url: "/products/interponte-espantalhos.webp", description: "", featured: false, order: 11 },
  { id: "alianca-boleira-rosa", name: "Boleiras decorativas", line: "", brand_id: "alianca", category_id: "utilidades-domesticas", image_url: "/products/alianca-boleira-rosa.webp", description: "", featured: false, order: 12 },
  { id: "baldes-com-alca", name: "Baldes com alça", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-com-alca.webp", description: "", featured: false, order: 13 },
  { id: "allmix-garrafa-termica", name: "Garrafa térmica", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-garrafa-termica.webp", description: "", featured: false, order: 14 },
  { id: "amilplast-peneira-azul", name: "Peneira plástica com cabo", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-peneira-azul.webp", description: "", featured: false, order: 15 },
  { id: "rio-tijucas-colheres-silicone", name: "Colheres de silicone", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-colheres-silicone.webp", description: "", featured: false, order: 16 },
  { id: "interponte-bola-sanfonada", name: "Bolas sanfonadas decorativas", line: "", brand_id: "interponte", category_id: "presentes-e-decoracao", image_url: "/products/interponte-bola-sanfonada.webp", description: "", featured: false, order: 17 },
  { id: "alianca-copo-duplo", name: "Copos de vidro duplo", line: "", brand_id: "alianca", category_id: "utilidades-domesticas", image_url: "/products/alianca-copo-duplo.webp", description: "", featured: false, order: 18 },
  { id: "baldes-coloridos", name: "Baldes coloridos", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-coloridos.webp", description: "", featured: false, order: 19 },
  { id: "allmix-canecas-ceramica", name: "Canecas de cerâmica", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-canecas-ceramica.webp", description: "", featured: false, order: 20 },
  { id: "amilplast-porta-temperos", name: "Porta-temperos", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-porta-temperos.webp", description: "", featured: false, order: 21 },
  { id: "rio-tijucas-espatulas-silicone", name: "Espátulas de silicone", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-espatulas-silicone.webp", description: "", featured: false, order: 22 },
  { id: "interponte-pompons", name: "Pompons metalizados", line: "", brand_id: "interponte", category_id: "presentes-e-decoracao", image_url: "/products/interponte-pompons.webp", description: "", featured: false, order: 23 },
  { id: "alianca-lupas", name: "Lupas de mão com LED", line: "", brand_id: "alianca", category_id: "outros-produtos", image_url: "/products/alianca-lupas.webp", description: "", featured: false, order: 24 },
  { id: "baldes-frisados", name: "Baldes frisados", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-frisados.webp", description: "", featured: false, order: 25 },
  { id: "allmix-pratos-ceramica", name: "Pratos de cerâmica", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-pratos-ceramica.webp", description: "", featured: false, order: 26 },
  { id: "amilplast-porta-temperos-berco", name: "Porta-temperos berço", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-porta-temperos-berco.webp", description: "", featured: false, order: 27 },
  { id: "rio-tijucas-forma-silicone", name: "Forma de silicone", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-forma-silicone.webp", description: "", featured: false, order: 28 },
  { id: "interponte-tiaras", name: "Tiaras decoradas", line: "", brand_id: "interponte", category_id: "presentes-e-decoracao", image_url: "/products/interponte-tiaras.webp", description: "", featured: false, order: 29 },
  { id: "alianca-estojos", name: "Estojos", line: "", brand_id: "alianca", category_id: "papelaria", image_url: "/products/alianca-estojos.webp", description: "", featured: false, order: 30 },
  { id: "baldes-com-tampa", name: "Baldes com tampa", line: "Baldes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/baldes-com-tampa.webp", description: "", featured: false, order: 31 },
  { id: "allmix-tigelas-ceramica", name: "Tigelas de cerâmica", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-tigelas-ceramica.webp", description: "", featured: false, order: 32 },
  { id: "amilplast-porta-condimentos", name: "Porta-condimentos aramado", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-porta-condimentos.webp", description: "", featured: false, order: 33 },
  { id: "rio-tijucas-chaleiras-ceramica", name: "Chaleiras de cerâmica", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-chaleiras-ceramica.webp", description: "", featured: false, order: 34 },
  { id: "interponte-kit-festa", name: "Kit para festa", line: "", brand_id: "interponte", category_id: "presentes-e-decoracao", image_url: "/products/interponte-kit-festa.webp", description: "", featured: false, order: 35 },
  { id: "alianca-panos", name: "Panos de microfibra", line: "", brand_id: "alianca", category_id: "utilidades-domesticas", image_url: "/products/alianca-panos.webp", description: "", featured: false, order: 36 },
  { id: "cestos-telados-com-tampa", name: "Cestos telados com tampa", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cestos-telados-com-tampa.webp", description: "", featured: false, order: 37 },
  { id: "allmix-queijeira-vidro", name: "Queijeira com tampa de vidro", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-queijeira-vidro.webp", description: "", featured: false, order: 38 },
  { id: "amilplast-escorredor-duplo", name: "Escorredor de louças duplo", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-escorredor-duplo.webp", description: "", featured: false, order: 39 },
  { id: "rio-tijucas-cesto-metal", name: "Cesto de metal", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-cesto-metal.webp", description: "", featured: false, order: 40 },
  { id: "interponte-leque", name: "Leques", line: "", brand_id: "interponte", category_id: "presentes-e-decoracao", image_url: "/products/interponte-leque.webp", description: "", featured: false, order: 41 },
  { id: "alianca-carrinhos", name: "Carrinhos de brinquedo", line: "", brand_id: "alianca", category_id: "brinquedos-e-pelucias", image_url: "/products/alianca-carrinhos.webp", description: "", featured: false, order: 42 },
  { id: "cestos-telados", name: "Cestos telados", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cestos-telados.webp", description: "", featured: false, order: 43 },
  { id: "allmix-copos-vidro", name: "Copos de vidro", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-copos-vidro.webp", description: "", featured: false, order: 44 },
  { id: "amilplast-porta-shampoo", name: "Porta-shampoo com saboneteira", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-porta-shampoo.webp", description: "", featured: false, order: 45 },
  { id: "rio-tijucas-copos-vidro", name: "Copos de vidro", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-copos-vidro.webp", description: "", featured: false, order: 46 },
  { id: "interponte-capas-chuva", name: "Capas de chuva infantis", line: "", brand_id: "interponte", category_id: "outros-produtos", image_url: "/products/interponte-capas-chuva.webp", description: "", featured: false, order: 47 },
  { id: "alianca-avioes", name: "Aviões de brinquedo", line: "", brand_id: "alianca", category_id: "brinquedos-e-pelucias", image_url: "/products/alianca-avioes.webp", description: "", featured: false, order: 48 },
  { id: "cesto-retangular-com-tampa", name: "Cesto telado retangular", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cesto-retangular-com-tampa.webp", description: "", featured: false, order: 49 },
  { id: "allmix-potes-vidro-tampa", name: "Potes de vidro com tampa", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-potes-vidro-tampa.webp", description: "", featured: false, order: 50 },
  { id: "amilplast-cabides", name: "Cabides coloridos", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-cabides.webp", description: "", featured: false, order: 51 },
  { id: "rio-tijucas-escorredor-inox", name: "Escorredor inox", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-escorredor-inox.webp", description: "", featured: false, order: 52 },
  { id: "interponte-guarda-chuva", name: "Guarda-chuvas", line: "", brand_id: "interponte", category_id: "outros-produtos", image_url: "/products/interponte-guarda-chuva.webp", description: "", featured: false, order: 53 },
  { id: "alianca-mola", name: "Mola colorida", line: "", brand_id: "alianca", category_id: "brinquedos-e-pelucias", image_url: "/products/alianca-mola.webp", description: "", featured: false, order: 54 },
  { id: "cestos-com-tampa", name: "Cestos com tampa", line: "Cestos", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cestos-com-tampa.webp", description: "", featured: false, order: 55 },
  { id: "allmix-pote-hermetico", name: "Pote hermético de vidro", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-pote-hermetico.webp", description: "", featured: false, order: 56 },
  { id: "amilplast-porta-temperos-cesta", name: "Porta-temperos cesta", line: "", brand_id: "amilplast", category_id: "utilidades-domesticas", image_url: "/products/amilplast-porta-temperos-cesta.webp", description: "", featured: false, order: 57 },
  { id: "rio-tijucas-fruteira-metal", name: "Fruteira de metal", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-fruteira-metal.webp", description: "", featured: false, order: 58 },
  { id: "interponte-luvas", name: "Luvas de inverno", line: "", brand_id: "interponte", category_id: "outros-produtos", image_url: "/products/interponte-luvas.webp", description: "", featured: false, order: 59 },
  { id: "alianca-taco", name: "Taco infantil", line: "", brand_id: "alianca", category_id: "brinquedos-e-pelucias", image_url: "/products/alianca-taco.webp", description: "", featured: false, order: 60 },
  { id: "lixeiras-teladas", name: "Lixeiras teladas", line: "Lixeiras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/lixeiras-teladas.webp", description: "", featured: false, order: 61 },
  { id: "allmix-tabuas-bambu", name: "Tábuas de bambu", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-tabuas-bambu.webp", description: "", featured: false, order: 62 },
  { id: "rio-tijucas-funil-inox", name: "Funis de inox", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-funil-inox.webp", description: "", featured: false, order: 63 },
  { id: "interponte-canetas-coloridas", name: "Canetas coloridas", line: "", brand_id: "interponte", category_id: "papelaria", image_url: "/products/interponte-canetas-coloridas.webp", description: "", featured: false, order: 64 },
  { id: "alianca-raquete", name: "Raquete de praia", line: "", brand_id: "alianca", category_id: "brinquedos-e-pelucias", image_url: "/products/alianca-raquete.webp", description: "", featured: false, order: 65 },
  { id: "lixeira-com-pedal", name: "Lixeiras com pedal", line: "Lixeiras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/lixeira-com-pedal.webp", description: "", featured: false, order: 66 },
  { id: "allmix-luvas-forno", name: "Luvas de forno de silicone", line: "", brand_id: "allmix", category_id: "utilidades-domesticas", image_url: "/products/allmix-luvas-forno.webp", description: "", featured: false, order: 67 },
  { id: "rio-tijucas-pelucia-pet", name: "Brinquedos de pelúcia para pets", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-pelucia-pet.webp", description: "", featured: false, order: 68 },
  { id: "interponte-canetas-pompom", name: "Canetas decoradas", line: "", brand_id: "interponte", category_id: "papelaria", image_url: "/products/interponte-canetas-pompom.webp", description: "", featured: false, order: 69 },
  { id: "alianca-garras-cabelo", name: "Garras de cabelo", line: "", brand_id: "alianca", category_id: "cosmeticos-e-maquiagens", image_url: "/products/alianca-garras-cabelo.webp", description: "", featured: false, order: 70 },
  { id: "lixeiras-pedal-coloridas", name: "Lixeiras com pedal coloridas", line: "Lixeiras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/lixeiras-pedal-coloridas.webp", description: "", featured: false, order: 71 },
  { id: "rio-tijucas-bola-pet", name: "Bola de brinquedo para pets", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-bola-pet.webp", description: "", featured: false, order: 72 },
  { id: "caixas-para-verduras", name: "Caixas para verduras", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/caixas-para-verduras.webp", description: "", featured: false, order: 73 },
  { id: "rio-tijucas-brinquedo-tpr", name: "Brinquedos de borracha para pets", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-brinquedo-tpr.webp", description: "", featured: false, order: 74 },
  { id: "pazinhas", name: "Pazinhas", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/pazinhas.webp", description: "", featured: false, order: 75 },
  { id: "rio-tijucas-coleira-pet", name: "Coleiras para pets", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-coleira-pet.webp", description: "", featured: false, order: 76 },
  { id: "cabides", name: "Cabides", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cabides.webp", description: "", featured: false, order: 77 },
  { id: "rio-tijucas-comedouros", name: "Comedouros pet", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-comedouros.webp", description: "", featured: false, order: 78 },
  { id: "tabuas-de-corte", name: "Tábuas de corte", line: "Utilidades", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/tabuas-de-corte.webp", description: "", featured: false, order: 79 },
  { id: "rio-tijucas-cama-pet", name: "Cama pet felpuda", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-cama-pet.webp", description: "", featured: false, order: 80 },
  { id: "travessas-multiuso", name: "Travessas multiuso", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/travessas-multiuso.webp", description: "", featured: false, order: 81 },
  { id: "rio-tijucas-brinquedos-gato", name: "Brinquedos para gatos", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-brinquedos-gato.webp", description: "", featured: false, order: 82 },
  { id: "canecas", name: "Canecas", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/canecas.webp", description: "", featured: false, order: 83 },
  { id: "rio-tijucas-bolinhas-gato", name: "Bolinhas para gatos", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-bolinhas-gato.webp", description: "", featured: false, order: 84 },
  { id: "jarras-com-tampa", name: "Jarras com tampa", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/jarras-com-tampa.webp", description: "", featured: false, order: 85 },
  { id: "rio-tijucas-peitoral", name: "Coleiras com peitoral", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-peitoral.webp", description: "", featured: false, order: 86 },
  { id: "jarra-com-espremedor", name: "Jarra com espremedor", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/jarra-com-espremedor.webp", description: "", featured: false, order: 87 },
  { id: "rio-tijucas-adesivos", name: "Adesivos decorativos", line: "", brand_id: "rio-tijucas", category_id: "papelaria", image_url: "/products/rio-tijucas-adesivos.webp", description: "", featured: false, order: 88 },
  { id: "jarras-transparentes", name: "Jarras transparentes", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/jarras-transparentes.webp", description: "", featured: false, order: 89 },
  { id: "rio-tijucas-agendas", name: "Agendas", line: "", brand_id: "rio-tijucas", category_id: "papelaria", image_url: "/products/rio-tijucas-agendas.webp", description: "", featured: false, order: 90 },
  { id: "escorredores-de-loucas", name: "Escorredores de louças", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/escorredores-de-loucas.webp", description: "", featured: false, order: 91 },
  { id: "rio-tijucas-clips", name: "Clips de metal", line: "", brand_id: "rio-tijucas", category_id: "papelaria", image_url: "/products/rio-tijucas-clips.webp", description: "", featured: false, order: 92 },
  { id: "cobre-tudo", name: "Cobre tudo", line: "Utensílios", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cobre-tudo.webp", description: "", featured: false, order: 93 },
  { id: "rio-tijucas-etiquetas", name: "Etiquetas adesivas", line: "", brand_id: "rio-tijucas", category_id: "papelaria", image_url: "/products/rio-tijucas-etiquetas.webp", description: "", featured: false, order: 94 },
  { id: "potes-para-mantimentos", name: "Potes para mantimentos", line: "Potes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/potes-para-mantimentos.webp", description: "", featured: false, order: 95 },
  { id: "rio-tijucas-grampeador", name: "Grampeador de metal", line: "", brand_id: "rio-tijucas", category_id: "papelaria", image_url: "/products/rio-tijucas-grampeador.webp", description: "", featured: false, order: 96 },
  { id: "potes-redondos-com-tampa", name: "Potes redondos com tampa", line: "Potes", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/potes-redondos-com-tampa.webp", description: "", featured: false, order: 97 },
  { id: "rio-tijucas-imas-painel", name: "Ímãs para painel", line: "", brand_id: "rio-tijucas", category_id: "papelaria", image_url: "/products/rio-tijucas-imas-painel.webp", description: "", featured: false, order: 98 },
  { id: "caixas-organizadoras", name: "Caixas organizadoras", line: "Caixas organizadoras", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/caixas-organizadoras.webp", description: "", featured: false, order: 99 },
  { id: "rio-tijucas-buchas-banho", name: "Buchas de banho", line: "", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-buchas-banho.webp", description: "", featured: false, order: 100 },
  { id: "poltronas-infantis", name: "Poltronas infantis", line: "Infantil", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/poltronas-infantis.webp", description: "", featured: false, order: 101 },
  { id: "rio-tijucas-kit-manicure", name: "Kit manicure", line: "", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-kit-manicure.webp", description: "", featured: false, order: 102 },
  { id: "mesas-infantis", name: "Mesas infantis", line: "Infantil", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/mesas-infantis.webp", description: "", featured: false, order: 103 },
  { id: "rio-tijucas-kit-viagem", name: "Kit viagem de silicone", line: "", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-kit-viagem.webp", description: "", featured: false, order: 104 },
  { id: "banheiras-infantis", name: "Banheiras infantis", line: "Infantil", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/banheiras-infantis.webp", description: "", featured: false, order: 105 },
  { id: "rio-tijucas-bolsa-agua-quente", name: "Bolsas de água quente", line: "", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-bolsa-agua-quente.webp", description: "", featured: false, order: 106 },
  { id: "poltronas", name: "Poltronas", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/poltronas.webp", description: "", featured: false, order: 107 },
  { id: "rio-tijucas-escova-banho", name: "Escovas de banho", line: "", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-escova-banho.webp", description: "", featured: false, order: 108 },
  { id: "cadeiras", name: "Cadeiras", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cadeiras.webp", description: "", featured: false, order: 109 },
  { id: "rio-tijucas-mascara-dormir", name: "Máscara para dormir", line: "", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-mascara-dormir.webp", description: "", featured: false, order: 110 },
  { id: "banquetas", name: "Banquetas", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/banquetas.webp", description: "", featured: false, order: 111 },
  { id: "rio-tijucas-cachepots", name: "Cachepots de metal", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-cachepots.webp", description: "", featured: false, order: 112 },
  { id: "cadeiras-design", name: "Cadeiras design", line: "Móveis", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/cadeiras-design.webp", description: "", featured: false, order: 113 },
  { id: "rio-tijucas-casticais", name: "Castiçais de vidro", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-casticais.webp", description: "", featured: false, order: 114 },
  { id: "vasos-redondos", name: "Vasos redondos", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/vasos-redondos.webp", description: "", featured: false, order: 115 },
  { id: "rio-tijucas-latas-decorativas", name: "Latas decorativas", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-latas-decorativas.webp", description: "", featured: false, order: 116 },
  { id: "pratos-para-vaso", name: "Pratos para vaso", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/pratos-para-vaso.webp", description: "", featured: false, order: 117 },
  { id: "rio-tijucas-peixe-ceramica", name: "Enfeite de cerâmica", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-peixe-ceramica.webp", description: "", featured: false, order: 118 },
  { id: "vasos-de-parede", name: "Vasos de parede", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/vasos-de-parede.webp", description: "", featured: false, order: 119 },
  { id: "rio-tijucas-barcos", name: "Barcos de madeira decorativos", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-barcos.webp", description: "", featured: false, order: 120 },
  { id: "vasos-quadrados", name: "Vasos quadrados", line: "Jardinagem", brand_id: "merconplas", category_id: "utilidades-domesticas", image_url: "/products/vasos-quadrados.webp", description: "", featured: false, order: 121 },
  { id: "rio-tijucas-aparador-livros", name: "Aparadores de livros", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-aparador-livros.webp", description: "", featured: false, order: 122 },
  { id: "rio-tijucas-difusor", name: "Difusor de aromas", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-difusor.webp", description: "", featured: false, order: 123 },
  { id: "rio-tijucas-luminaria", name: "Luminária de mesa", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-luminaria.webp", description: "", featured: false, order: 124 },
  { id: "rio-tijucas-dinos", name: "Dinossauros de pelúcia", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-dinos.webp", description: "", featured: false, order: 125 },
  { id: "rio-tijucas-leoes", name: "Bichinhos de pelúcia", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-leoes.webp", description: "", featured: false, order: 126 },
  { id: "rio-tijucas-cachorros", name: "Cachorrinhos de pelúcia", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-cachorros.webp", description: "", featured: false, order: 127 },
  { id: "rio-tijucas-caes-bandana", name: "Cães de pelúcia", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-caes-bandana.webp", description: "", featured: false, order: 128 },
  { id: "rio-tijucas-ursos", name: "Pelúcias de animais", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-ursos.webp", description: "", featured: false, order: 129 },
  { id: "rio-tijucas-pinguins", name: "Pinguins de pelúcia", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-pinguins.webp", description: "", featured: false, order: 130 },
  { id: "rio-tijucas-ursinho", name: "Ursinho de pelúcia", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-ursinho.webp", description: "", featured: false, order: 131 },
  { id: "rio-tijucas-vaso-vidro-estriado", name: "Vaso de vidro estriado", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-vaso-vidro-estriado.webp", poster: true, description: "", featured: false, order: 132 },
  { id: "rio-tijucas-copo-infantil-canudo", name: "Copo infantil com canudo", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-copo-infantil-canudo.webp", poster: true, description: "", featured: false, order: 133 },
  { id: "rio-tijucas-bola-basquete", name: "Bola de basquete de borracha", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-bola-basquete.webp", poster: true, description: "", featured: false, order: 134 },
  { id: "rio-tijucas-coelho-pascoa", name: "Coelho de pelúcia de Páscoa", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-coelho-pascoa.webp", poster: true, description: "", featured: false, order: 135 },
  { id: "rio-tijucas-ursos-pelucia-18cm", name: "Ursos de pelúcia 18 cm", line: "", brand_id: "rio-tijucas", category_id: "brinquedos-e-pelucias", image_url: "/products/rio-tijucas-ursos-pelucia-18cm.webp", poster: true, description: "", featured: false, order: 136 },
  { id: "rio-tijucas-brinquedo-pet-rato", name: "Brinquedo pet com ratinho", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-brinquedo-pet-rato.webp", poster: true, description: "", featured: false, order: 137 },
  { id: "rio-tijucas-borrifador-vidro", name: "Borrifador de vidro", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-borrifador-vidro.webp", poster: true, description: "", featured: false, order: 138 },
  { id: "rio-tijucas-fruteira-metal", name: "Fruteira de metal com gancho", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-fruteira-metal.webp", poster: true, description: "", featured: false, order: 139 },
  { id: "rio-tijucas-clips-coloridos", name: "Clips de metal coloridos", line: "", brand_id: "rio-tijucas", category_id: "papelaria", image_url: "/products/rio-tijucas-clips-coloridos.webp", poster: true, description: "", featured: false, order: 140 },
  { id: "rio-tijucas-campainha-presenca", name: "Campainha com sensor de presença", line: "", brand_id: "rio-tijucas", category_id: "outros-produtos", image_url: "/products/rio-tijucas-campainha-presenca.webp", poster: true, description: "", featured: false, order: 141 },
  { id: "rio-tijucas-caixas-ferramentas", name: "Caixas para ferramentas", line: "", brand_id: "rio-tijucas", category_id: "outros-produtos", image_url: "/products/rio-tijucas-caixas-ferramentas.webp", poster: true, description: "", featured: false, order: 142 },
  { id: "rio-tijucas-brinquedo-pet-pena", name: "Brinquedo pet de plástico e pena", line: "", brand_id: "rio-tijucas", category_id: "linha-pet", image_url: "/products/rio-tijucas-brinquedo-pet-pena.webp", poster: true, description: "", featured: false, order: 143 },
  { id: "rio-tijucas-rohkea-iluminadores", name: "Duo de iluminadores", line: "RohKea", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-rohkea-iluminadores.webp", poster: true, description: "", featured: false, order: 144 },
  { id: "rio-tijucas-sensor-presenca", name: "Sensor de presença", line: "", brand_id: "rio-tijucas", category_id: "outros-produtos", image_url: "/products/rio-tijucas-sensor-presenca.webp", poster: true, description: "", featured: false, order: 145 },
  { id: "rio-tijucas-rohkea-lip-gloss-infantil", name: "Lip gloss infantil", line: "RohKea", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-rohkea-lip-gloss-infantil.webp", poster: true, description: "", featured: false, order: 146 },
  { id: "rio-tijucas-porta-panela-bambu", name: "Porta-panela de bambu", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-porta-panela-bambu.webp", poster: true, description: "", featured: false, order: 147 },
  { id: "rio-tijucas-vaso-vidro-liso", name: "Vaso de vidro liso", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-vaso-vidro-liso.webp", poster: true, description: "", featured: false, order: 148 },
  { id: "rio-tijucas-barco-madeira", name: "Barco enfeite de madeira", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-barco-madeira.webp", poster: true, description: "", featured: false, order: 149 },
  { id: "rio-tijucas-fio-de-fada", name: "Fio de fada com LED", line: "", brand_id: "rio-tijucas", category_id: "presentes-e-decoracao", image_url: "/products/rio-tijucas-fio-de-fada.webp", poster: true, description: "", featured: false, order: 150 },
  { id: "rio-tijucas-rohkea-pincel", name: "Pincel de maquiagem", line: "RohKea", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-rohkea-pincel.webp", poster: true, description: "", featured: false, order: 151 },
  { id: "rio-tijucas-rohkea-blush", name: "Blush unitário", line: "RohKea", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-rohkea-blush.webp", poster: true, description: "", featured: false, order: 152 },
  { id: "rio-tijucas-cabide-madeira", name: "Cabide de madeira", line: "", brand_id: "rio-tijucas", category_id: "utilidades-domesticas", image_url: "/products/rio-tijucas-cabide-madeira.webp", poster: true, description: "", featured: false, order: 153 },
  { id: "rio-tijucas-rohkea-apontador", name: "Apontador de maquiagem", line: "RohKea", brand_id: "rio-tijucas", category_id: "cosmeticos-e-maquiagens", image_url: "/products/rio-tijucas-rohkea-apontador.webp", poster: true, description: "", featured: false, order: 154 },
];

export const PRODUCT_LINES = ["Bacias", "Baldes", "Cestos", "Lixeiras", "Utilidades", "Utensílios", "Potes", "Caixas organizadoras", "Infantil", "Móveis", "Jardinagem", "RohKea"];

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
