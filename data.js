const products = [
  // Computadores Gamer
  {
    id: 1,
    name: "Nitro Gamer Pro",
    price: 7499.99,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "O computador definitivo para jogos de alta performance. Equipado com a mais recente GPU NVIDIA RTX 4070 e processador Intel Core i7 de 13ª geração, oferece experiência imersiva em jogos 4K com taxas de atualização ultra altas. Sistema de refrigeração avançado mantém o desempenho máximo mesmo durante longas sessões de jogo.",
    tags: ["gamer"],
    specs: {
      Processador: "Intel Core i7-13700K (16 núcleos, 24 threads)",
      RAM: "32GB DDR5 5600MHz RGB",
      Armazenamento: "1TB NVMe SSD + 2TB HDD",
      GPU: "NVIDIA GeForce RTX 4070 12GB GDDR6X",
      Refrigeração: "Sistema líquido AIO 360mm",
      Fonte: "850W 80 Plus Gold",
      RGB: "Iluminação RGB personalizável"
    },
    rating: 4.9
  },
  {
    id: 2,
    name: "Furia Gaming Elite",
    price: 8999.99,
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Maquina de alto desempenho com placa de vídeo RTX 4080 e processador AMD Ryzen 9. Perfeita para jogos em 4K e realidade virtual. Design agressivo com iluminação RGB e sistema de refrigeração líquida customizável.",
    tags: ["gamer"],
    specs: {
      Processador: "AMD Ryzen 9 7900X (12 núcleos, 24 threads)",
      RAM: "64GB DDR5 6000MHz RGB",
      Armazenamento: "2TB NVMe SSD PCIe 5.0",
      GPU: "NVIDIA GeForce RTX 4080 16GB GDDR6X",
      Refrigeração: "Sistema líquido customizado",
      Fonte: "1000W 80 Plus Platinum",
      Conectividade: "WiFi 6E, Bluetooth 5.3"
    },
    rating: 4.95
  },
  {
    id: 3,
    name: "Thunder Gaming Pro",
    price: 5499.99,
    image: "https://images.unsplash.com/photo-1551645120-d70bfe84c826?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Computador gamer de excelente custo-benefício com RTX 4060 Ti e processador Intel Core i5. Ideal para jogos em Full HD e Quad HD com alto FPS. Design compacto com excelente fluxo de ar e refrigeração eficiente.",
    tags: ["gamer"],
    specs: {
      Processador: "Intel Core i5-13600K (14 núcleos, 20 threads)",
      RAM: "16GB DDR5 5200MHz",
      Armazenamento: "1TB NVMe SSD",
      GPU: "NVIDIA GeForce RTX 4060 Ti 8GB",
      Refrigeração: "Air Cooler de alto desempenho",
      Fonte: "750W 80 Plus Gold",
      Portas: "USB-C, HDMI 2.1, DisplayPort 1.4a"
    },
    rating: 4.7
  },
  
  // Computadores Programador
  {
    id: 4,
    name: "CodeMaster DevStation",
    price: 5899.99,
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Estação de trabalho perfeita para desenvolvedores e profissionais de TI. Processador AMD Ryzen 9 com 12 núcleos e 64GB de RAM garantem multitarefa pesada e compilação rápida. Armazenamento SSD ultra-rápido para carregamento instantâneo de ambientes de desenvolvimento e bancos de dados.",
    tags: ["programador"],
    specs: {
      Processador: "AMD Ryzen 9 7900X (12 núcleos, 24 threads)",
      RAM: "64GB DDR5 5200MHz",
      Armazenamento: "2TB NVMe SSD PCIe 4.0",
      GPU: "NVIDIA RTX A4000 16GB (Workstation)",
      Sistema: "Linux Ubuntu LTS / Windows 11 Pro (dual boot)",
      Refrigeração: "Air Cooler de alto desempenho",
      Portas: "USB-C Thunderbolt 4, 10 portas USB 3.2"
    },
    rating: 4.8
  },
  {
    id: 5,
    name: "DevPro Workstation",
    price: 6899.99,
    image: "https://images.unsplash.com/photo-1593642634524-b40b5baae6bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Estação de trabalho profissional com processador Intel Core i9 e 128GB de RAM. Ideal para desenvolvimento pesado, virtualização, e processamento de big data. Placa de vídeo workstation certificada para aplicações profissionais.",
    tags: ["programador"],
    specs: {
      Processador: "Intel Core i9-13900K (24 núcleos, 32 threads)",
      RAM: "128GB DDR5 5600MHz ECC",
      Armazenamento: "4TB NVMe SSD RAID 0",
      GPU: "NVIDIA RTX A5000 24GB GDDR6",
      Sistema: "Windows 11 Pro for Workstations",
      Refrigeração: "Sistema líquido AIO 280mm",
      Segurança: "TPM 2.0, BitLocker support"
    },
    rating: 4.9
  },
  {
    id: 6,
    name: "DevBox Essential",
    price: 4299.99,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Configuração equilibrada para desenvolvedores iniciantes e freelancers. Combina bom desempenho com preço acessível. Ideal para desenvolvimento web, aplicações móveis e pequenos projetos de software.",
    tags: ["programador"],
    specs: {
      Processador: "AMD Ryzen 7 7700X (8 núcleos, 16 threads)",
      RAM: "32GB DDR5 4800MHz",
      Armazenamento: "1TB NVMe SSD",
      GPU: "AMD Radeon Pro W6600 8GB",
      Sistema: "Ubuntu 22.04 LTS / Windows 11 Pro",
      Refrigeração: "Air Cooler eficiente e silencioso",
      Conectividade: "WiFi 6, Gigabit Ethernet"
    },
    rating: 4.6
  },
  
  // Computadores Estudante
  {
    id: 7,
    name: "StudyBook Essential",
    price: 3299.99,
    image: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "O computador ideal para estudantes, com ótimo custo-benefício e desempenho equilibrado. Leve, silencioso e com bateria de longa duração para acompanhar sua rotina de estudos. Perfeito para pesquisa, trabalhos acadêmicos, videoaulas e reuniões online.",
    tags: ["estudante"],
    specs: {
      Processador: "AMD Ryzen 7 5700U (8 núcleos, 16 threads)",
      RAM: "16GB DDR4 3200MHz",
      Armazenamento: "512GB NVMe SSD",
      Tela: "15.6\" Full HD IPS (1920x1080)",
      GPU: "AMD Radeon Graphics Integrada",
      Bateria: "Até 12 horas de uso",
      Peso: "1.78 kg",
      Portas: "USB-C, USB 3.2, HDMI, leitor de cartões"
    },
    rating: 4.6
  },
  {
    id: 8,
    name: "Campus Pro",
    price: 3999.99,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Notebook versátil com tela touchscreen de 360° e caneta digital inclusa. Ideal para estudantes de arquitetura, design e artes. Desempenho sólido para multitarefa e aplicações educacionais.",
    tags: ["estudante"],
    specs: {
      Processador: "Intel Core i5-1240P (12 núcleos, 16 threads)",
      RAM: "16GB LPDDR5 4800MHz",
      Armazenamento: "1TB NVMe SSD",
      Tela: "14\" Full HD IPS Touch (1920x1080)",
      GPU: "Intel Iris Xe Graphics",
      Bateria: "Até 14 horas de uso",
      Peso: "1.45 kg",
      Recursos: "Caneta digital, reconhecimento facial"
    },
    rating: 4.7
  },
  {
    id: 9,
    name: "Scholar Max",
    price: 2799.99,
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80",
    description: "Solução econômica e confiável para estudantes. Oferece desempenho adequado para tarefas educacionais, videoconferências e produtividade básica. Construção robusta para resistir ao uso diário no campus.",
    tags: ["estudante"],
    specs: {
      Processador: "Intel Core i3-1215U (6 núcleos, 8 threads)",
      RAM: "8GB DDR4 3200MHz",
      Armazenamento: "256GB NVMe SSD",
      Tela: "15.6\" HD (1366x768)",
      GPU: "Intel UHD Graphics",
      Bateria: "Até 10 horas de uso",
      Peso: "1.85 kg",
      Durabilidade: "Resistente a quedas, teclado à prova de derramamentos"
    },
    rating: 4.4
  }
];

// Elementos DOM
const productsContainer = document.getElementById('products-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('productModal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.querySelector('.close');
const penguinTooltip = document.getElementById('penguin-tooltip');

// Função para renderizar os produtos
function renderProducts(productsArray) {
  productsContainer.innerHTML = '';
  
  if (productsArray.length === 0) {
    productsContainer.innerHTML = '<p class="no-products">Nenhum produto encontrado nesta categoria</p>';
    return;
  }
  
  productsArray.forEach(product => {
    // Define a classe da tag baseada no tipo de produto
    let tagClass = '';
    let tagText = '';
    
    if (product.tags.includes('gamer')) {
      tagClass = 'gamer-tag';
      tagText = 'GAMER';
    } else if (product.tags.includes('programador')) {
      tagClass = 'programador-tag';
      tagText = 'PROGRAMADOR';
    } else if (product.tags.includes('estudante')) {
      tagClass = 'estudante-tag';
      tagText = 'ESTUDANTE';
    }
    
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    productCard.innerHTML = `
      <div class="product-tag ${tagClass}" data-category="${tagText.toLowerCase()}">${tagText}</div>
      <img src="${product.image}" alt="${product.name}" class="product-image">
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="price">R$ ${product.price.toFixed(2)}</div>
        <p class="description">${product.description.substring(0, 120)}...</p>
        
        <div class="specs">
          <div class="spec">
            <i class="fas fa-microchip"></i> ${product.specs.Processador.split(' ')[0]} ${product.specs.Processador.split(' ')[1]}
          </div>
          <div class="spec">
            <i class="fas fa-memory"></i> ${product.specs.RAM.split(' ')[0]}
          </div>
          <div class="spec">
            <i class="fas fa-hdd"></i> ${product.specs.Armazenamento.split(' ')[0]}
          </div>
        </div>
        
        <div class="rating">
          ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
          ${product.rating % 1 >= 0.5 ? '<i class="fas fa-star-half-alt"></i>' : ''}
          <span>${product.rating}/5.0</span>
        </div>
        
        <button class="add-to-cart">
          <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
        </button>
      </div>
    `;
    
    productCard.addEventListener('click', () => openModal(product));
    
    // Adiciona evento para mostrar o balão do pinguim
    productCard.addEventListener('mouseenter', function() {
      const tag = this.querySelector('.product-tag');
      const category = tag.dataset.category;
      let message = '';
      
      if (category === 'gamer') {
        message = 'Este computador é perfeito para gamers!';
      } else if (category === 'programador') {
        message = 'Ideal para programadores e desenvolvedores!';
      } else {
        message = 'Excelente para estudantes e tarefas acadêmicas!';
      }
      
      penguinTooltip.textContent = message;
      penguinTooltip.style.display = 'block';
    });
    
    productCard.addEventListener('mouseleave', function() {
      penguinTooltip.style.display = 'none';
    });
    
    productsContainer.appendChild(productCard);
  });
}

// Função para abrir o modal com detalhes do produto
function openModal(product) {
  modalBody.innerHTML = `
    <div class="modal-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="modal-details">
      <h2>${product.name}</h2>
      <div class="price">R$ ${product.price.toFixed(2)}</div>
      <p class="description">${product.description}</p>
      
      <div class="modal-specs">
        ${Object.entries(product.specs).map(([key, value]) => `
          <div class="spec-item">
            <div class="spec-name">${key}:</div>
            <div class="spec-value">${value}</div>
          </div>
        `).join('')}
      </div>
      
      <div class="modal-actions">
        <button class="buy-now">
          <i class="fas fa-bolt"></i> Comprar Agora
        </button>
        <button class="add-to-cart-modal">
          <i class="fas fa-shopping-cart"></i> Adicionar ao Carrinho
        </button>
      </div>
    </div>
  `;
  
  modal.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  
  // Adiciona evento ao botão Comprar Agora
  document.querySelector('.buy-now')?.addEventListener('click', () => {
    alert(`Compra do ${product.name} realizada com sucesso!`);
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  });

  // Adiciona evento ao botão Adicionar ao Carrinho no modal
  document.querySelector('.add-to-cart-modal')?.addEventListener('click', () => {
    alert(`${product.name} adicionado ao carrinho!`);
  });
}

// Fechar modal
closeModal.addEventListener('click', () => {
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
});

// Fechar modal ao clicar fora do conteúdo
window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
});

// Filtros
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    const filter = button.dataset.filter;
    
    if (filter === 'todos') {
      renderProducts(products);
    } else {
      const filteredProducts = products.filter(product => 
        product.tags.includes(filter)
      );
      renderProducts(filteredProducts);
    }
  });
});

// Adicionar ao carrinho
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('add-to-cart') || 
      e.target.closest('.add-to-cart')) {
    e.stopPropagation();
    const productCard = e.target.closest('.product-card');
    const productName = productCard.querySelector('h3').textContent;
    alert(`${productName} adicionado ao carrinho!`);
  }
});

// Interação com o pinguim
const penguin = document.querySelector('.penguin');
penguin.addEventListener('mouseenter', () => {
  penguinTooltip.textContent = "Olá! Eu sou o Penguim dos compiuters";
  penguinTooltip.style.display = 'block';
});

penguin.addEventListener('mouseleave', () => {
  penguinTooltip.style.display = 'none';
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(products);
});