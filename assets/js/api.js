/**
 * assets/js/api.js
 * Versão Client-Side Mock - DoaFácil (GitHub Pages)
 * Version: 2.3.0 - 2026-11-26
 * 
 * API simulada que funciona 100% no navegador sem backend.
 * Usa sessionStorage para dados temporários (perde ao fechar navegador).
 */

console.log('🚀 DoaFacil API v2.3.0 carregando...');

const DoaFacilAPI = (() => {
  
  // ─── Inicializa dados mockados ─────────────────────────────
  function _initMockData() {
    console.log('🔄 Inicializando dados mockados...');
    if (!sessionStorage.getItem('doafacil_mock_items')) {
      console.log('✅ Criando 12 itens mockados no sessionStorage');
      const mockItems = [
        { id: 1, title: 'Sofá de 3 lugares', category: 'moveis', images: ['./assets/img/items/item1.jpg'], condition: 'bom', description: 'Sofá de 3 lugares em tecido cinza, muito confortável para sala de estar. Apresenta leve desgaste nos braços mas estrutura firme e estofado em bom estado. Medidas aproximadas: 2m de largura.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'reservado', created_at: '2026-05-19T10:00:00.000Z', dimensions: '200cm x 90cm x 85cm', material: 'Tecido', color: 'Cinza', pickupMethod: 'Retirada no local' },
        { id: 2, title: 'Guarda-roupa 4 portas', category: 'moveis', images: ['./assets/img/items/item2.jpg'], condition: 'bom', description: 'Guarda-roupa espaçoso com 4 portas em madeira clara MDF. Possui espelho interno, gavetas funcionais e sem trincas ou danos estruturais. Ideal para quarto de casal. Necessita desmontagem para transporte.', location: 'Botafogo, Rio de Janeiro - RJ', donor_id: 998, donor: { name: 'João P.', location: 'Botafogo, RJ', verified: false, phone: '(21) 97222-3344' }, status: 'disponivel', created_at: new Date().toISOString(), dimensions: '180cm x 220cm x 60cm', material: 'MDF', color: 'Madeira clara', pickupMethod: 'Retirada no local' },
        { id: 3, title: 'Micro-ondas 30L', category: 'eletro', images: ['./assets/img/items/item3.jpg'], condition: 'otimo', description: 'Micro-ondas 30 litros funcionando perfeitamente. Testado e aprovado! Acompanha prato giratório original, manual de instruções e cabo de força. Potência 1200W, várias funções pré-programadas.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'disponivel', created_at: '2026-05-12T10:00:00.000Z', dimensions: '50cm x 40cm x 35cm', material: 'Metal e plástico', color: 'Branco', pickupMethod: 'Retirada no local' },
        { id: 4, title: 'Kit roupas infantis', category: 'roupas', images: ['./assets/img/items/item4.jpg'], condition: 'otimo', description: 'Lote com aproximadamente 15 peças de roupas infantis tamanhos 4 a 8 anos. Inclui camisetas, calças, shorts e vestidos. Todas as peças bem conservadas, limpas e sem manchas. Marcas variadas de qualidade.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'concluido', created_at: '2026-05-08T10:00:00.000Z', dimensions: 'Tamanhos 4-8 anos', material: 'Algodão', color: 'Variadas', pickupMethod: 'Retirada no local' },
        { id: 5, title: 'Mesa de escritório', category: 'moveis', images: ['./assets/img/items/item5.jpg'], condition: 'usado', description: 'Mesa retangular para escritório ou estudos, medindo 120x60cm. Apresenta alguns arranhões superficiais no tampo mas estrutura sólida e pés nivelados. Cor amadeirada escura, suporta computador e monitor tranquilamente.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'concluido', created_at: '2026-05-02T10:00:00.000Z', dimensions: '120cm x 60cm x 75cm', material: 'MDP', color: 'Amadeirado escuro', pickupMethod: 'Retirada no local' },
        { id: 6, title: 'Conjunto de panelas', category: 'utensilios', images: ['./assets/img/items/item6.jpg'], condition: 'bom', description: 'Conjunto de 5 panelas antiaderentes de qualidade. Inclui: panela pequena, média, grande, frigideira e caçarola. Revestimento antiaderente em bom estado, sem lascas. Cabos de baquelite resistentes ao calor.', location: 'Realengo, Rio de Janeiro - RJ', donor_id: 994, donor: { name: 'Paulo T.', location: 'Realengo, RJ', verified: false, phone: '(21) 93666-7788' }, status: 'disponivel', created_at: new Date().toISOString(), dimensions: 'Conjunto 5 peças', material: 'Alumínio antiaderente', color: 'Preto', pickupMethod: 'Retirada no local' },
        { id: 7, title: 'Tênis esportivo 42', category: 'calcados', images: ['./assets/img/items/item7.jpg'], condition: 'bom', description: 'Tênis esportivo tamanho 42 masculino, pouco usado. Solado em excelente estado com boa aderência, cabedal sem rasgos. Ideal para caminhadas e corridas leves. Palmilha removível para higienização.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'concluido', created_at: '2026-04-15T10:00:00.000Z', dimensions: 'Tamanho 42', material: 'Sintético', color: 'Preto com detalhes brancos', pickupMethod: 'Retirada no local' },
        { id: 8, title: 'Livros didáticos', category: 'escolar', images: ['./assets/img/items/item8.jpg'], condition: 'otimo', description: 'Coleção de livros didáticos do ensino médio (1º, 2º e 3º anos). Todas as matérias principais: Matemática, Português, História, Geografia, Física, Química e Biologia. Livros completos, sem anotações ou páginas faltando.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'concluido', created_at: '2026-04-28T10:00:00.000Z', dimensions: 'Coleção 21 livros', material: 'Papel', color: 'Variadas', pickupMethod: 'Retirada no local' },
        { id: 9, title: 'Cama solteiro', category: 'moveis', images: ['./assets/img/items/item9.jpg'], condition: 'bom', description: 'Cama de solteiro em madeira maciça com colchão de espuma D33 incluso. Estrutura firme sem rachaduras, colchão sem mofos ou manchas. Cabeceira simples e elegante. Já desmontada para facilitar o transporte.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'disponivel', created_at: '2026-04-03T10:00:00.000Z', dimensions: '190cm x 90cm', material: 'Madeira maciça', color: 'Natural', pickupMethod: 'Retirada no local' },
        { id: 10, title: 'Brinquedos variados', category: 'brinquedos', images: ['./assets/img/items/item10.jpg'], condition: 'bom', description: 'Lote com brinquedos infantis variados: quebra-cabeças (3-5 anos), carrinhos de metal e plástico, bonecas, jogos educativos e pelúcias. Tudo higienizado e em condições de uso. Aproximadamente 20 itens.', location: 'Sulacap, Rio de Janeiro - RJ', donor_id: 990, donor: { name: 'Renata M.', location: 'Sulacap, RJ', verified: false, phone: '(21) 89000-1122' }, status: 'disponivel', created_at: new Date().toISOString(), dimensions: 'Lote variado', material: 'Plástico e tecido', color: 'Variadas', pickupMethod: 'Retirada no local' },
        { id: 11, title: 'Geladeira 280L', category: 'eletro', images: ['./assets/img/items/item11.jpg'], condition: 'usado', description: 'Geladeira Frost Free 280 litros, 2 portas. Funciona perfeitamente, congela bem. Apresenta pequenas marcas externas de uso mas interior limpo e conservado. Motor silencioso, selo A de eficiência energética.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'concluido', created_at: '2026-03-14T10:00:00.000Z', dimensions: '170cm x 65cm x 70cm', material: 'Metal', color: 'Branco', pickupMethod: 'Retirada no local' },
        { id: 12, title: 'Mochila escolar', category: 'escolar', images: ['./assets/img/items/item12.jpg'], condition: 'otimo', description: 'Mochila escolar tamanho médio, nova e sem uso. Possui 3 compartimentos com zíper, bolso lateral para garrafa, alças acolchoadas e costas reforçadas. Ótima para ensino fundamental e médio.', location: 'Manguinhos, Rio de Janeiro - RJ', donor_id: 12345, donor: { name: 'Ana Silva', location: 'Manguinhos, RJ', verified: true, phone: '(21) 98765-4321' }, status: 'concluido', created_at: '2026-03-20T10:00:00.000Z', dimensions: '45cm x 32cm x 18cm', material: 'Poliéster', color: 'Azul marinho', pickupMethod: 'Retirada no local' }
      ];
      sessionStorage.setItem('doafacil_mock_items', JSON.stringify(mockItems));
      console.log('✅ 12 itens salvos no sessionStorage');
    } else {
      console.log('ℹ️ Itens já existem no sessionStorage');
    }

    if (!sessionStorage.getItem('doafacil_mock_users')) {
      sessionStorage.setItem('doafacil_mock_users', JSON.stringify([]));
    }

    if (!sessionStorage.getItem('doafacil_mock_reservations')) {
      // Criar reservas fake para itens recebidos pela Ana Silva
      const mockReservations = [
        { id: 101, item_id: 2, user_id: 12345, donor_id: 998, status: 'concluida', created_at: '2026-04-25T10:00:00.000Z', message: 'Preciso muito deste guarda-roupa!' },
        { id: 102, item_id: 10, user_id: 12345, donor_id: 990, status: 'concluida', created_at: '2026-04-18T10:00:00.000Z', message: 'Os brinquedos vão alegrar as crianças!' },
        { id: 103, item_id: 6, user_id: 12345, donor_id: 994, status: 'concluida', created_at: '2026-04-10T10:00:00.000Z', message: 'Preciso das panelas para minha nova casa.' }
      ];
      sessionStorage.setItem('doafacil_mock_reservations', JSON.stringify(mockReservations));
      console.log('✅ Reservas fake criadas');
    }
  }

  _initMockData();

  // ─── Helpers ────────────────────────────────────────────────
  function _mockResponse(data, delay = 100) {
    const deferred = $.Deferred();
    setTimeout(() => deferred.resolve(data), delay);
    return deferred.promise();
  }

  function _mockError(message, status = 400, delay = 100) {
    const deferred = $.Deferred();
    setTimeout(() => {
      deferred.reject({
        status,
        responseJSON: { error: message }
      });
    }, delay);
    return deferred.promise();
  }

  function _getUsers() {
    return JSON.parse(sessionStorage.getItem('doafacil_mock_users') || '[]');
  }

  function _saveUsers(users) {
    sessionStorage.setItem('doafacil_mock_users', JSON.stringify(users));
  }

  function _getItems() {
    return JSON.parse(sessionStorage.getItem('doafacil_mock_items') || '[]');
  }

  function _saveItems(items) {
    sessionStorage.setItem('doafacil_mock_items', JSON.stringify(items));
  }

  function _getReservations() {
    return JSON.parse(sessionStorage.getItem('doafacil_mock_reservations') || '[]');
  }

  function _saveReservations(reservations) {
    sessionStorage.setItem('doafacil_mock_reservations', JSON.stringify(reservations));
  }

  function _getCurrentUser() {
    const userStr = sessionStorage.getItem('doafacil_user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // ── Auth ────────────────────────────────────────────────────
  const Auth = {
    register(data) {
      // Sempre registra como Ana Silva (mesmo usuário do login)
      const newUser = {
        id: 12345,
        name: 'Ana Silva',
        email: 'ana.silva@email.com',
        phone: '(21) 98765-4321',
        cpf: '123.456.789-00',
        bairro: 'Manguinhos',
        address: 'Manguinhos, Rio de Janeiro - RJ',
        profileType: 'pessoa',
        verified: true,
        created_at: '2024-01-15T10:00:00.000Z'
      };

      const token = 'demo_token_ana_silva';
      sessionStorage.setItem('doafacil_token', token);
      sessionStorage.setItem('doafacil_user', JSON.stringify(newUser));
      sessionStorage.setItem('doafacil_current_user', JSON.stringify(newUser));
      sessionStorage.setItem('doafacil_fallback_session', 'true');

      return _mockResponse({ user: newUser, token });
    },

    login(credentials) {
      // Sempre loga com usuário demo fixo
      const user = {
        id: 12345,
        name: 'Ana Silva',
        email: 'ana.silva@email.com',
        phone: '(21) 98765-4321',
        cpf: '123.456.789-00',
        bairro: 'Manguinhos',
        address: 'Manguinhos, Rio de Janeiro - RJ',
        profileType: 'pessoa',
        verified: true,
        created_at: '2024-01-15T10:00:00.000Z'
      };

      const token = 'demo_token_ana_silva';
      sessionStorage.setItem('doafacil_token', token);
      sessionStorage.setItem('doafacil_user', JSON.stringify(user));
      sessionStorage.setItem('doafacil_current_user', JSON.stringify(user));
      sessionStorage.setItem('doafacil_fallback_session', 'true');

      return _mockResponse({ user, token });
    },

    forgotPassword(email) {
      return _mockResponse({ message: 'Email de recuperação enviado' });
    },

    resetPassword(token, password, confirmPassword) {
      return _mockResponse({ message: 'Senha redefinida com sucesso' });
    },

    logout() {
      sessionStorage.removeItem('doafacil_token');
      sessionStorage.removeItem('doafacil_user');
      sessionStorage.removeItem('doafacil_current_user');
      sessionStorage.removeItem('doafacil_fallback_session');
      return _mockResponse({ message: 'Logout realizado' });
    },

    isLoggedIn() {
      return !!sessionStorage.getItem('doafacil_token');
    },

    isFallbackSession() {
      return sessionStorage.getItem('doafacil_fallback_session') === 'true';
    },

    hasRealSession() {
      return this.isLoggedIn();
    },

    getCurrentUser() {
      const raw = sessionStorage.getItem('doafacil_user');
      return raw ? JSON.parse(raw) : null;
    },

    deleteAccount() {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const users = _getUsers();
      const filtered = users.filter(u => u.id !== currentUser.id);
      _saveUsers(filtered);

      sessionStorage.removeItem('doafacil_token');
      sessionStorage.removeItem('doafacil_user');
      sessionStorage.removeItem('doafacil_current_user');
      sessionStorage.removeItem('doafacil_fallback_session');

      return _mockResponse({ message: 'Conta excluída' });
    },
  };

  // ── Usuários ────────────────────────────────────────────────
  const Users = {
    getMe() {
      const user = _getCurrentUser();
      if (!user) {
        return _mockError('Não autenticado', 401);
      }

      // Calcula estatísticas do usuário
      const allItems = _getItems();
      const reservations = _getReservations();
      
      const donated = allItems.filter(item => item.donor_id === user.id).length;
      const received = reservations.filter(r => r.user_id === user.id && r.status === 'concluida').length;
      
      const userWithStats = {
        ...user,
        stats: {
          donated,
          received,
          is_recurrent: donated >= 3
        }
      };

      return _mockResponse({ user: userWithStats });
    },

    getById(id) {
      const users = _getUsers();
      const user = users.find(u => u.id == id);
      if (!user) {
        return _mockError('Usuário não encontrado', 404);
      }
      return _mockResponse({ user });
    },

    updateMe(data) {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const users = _getUsers();
      const index = users.findIndex(u => u.id === currentUser.id);
      
      if (index === -1) {
        return _mockError('Usuário não encontrado', 404);
      }

      const updatedUser = { ...users[index], ...data, id: users[index].id };
      users[index] = updatedUser;
      _saveUsers(users);

      sessionStorage.setItem('doafacil_user', JSON.stringify(updatedUser));
      sessionStorage.setItem('doafacil_current_user', JSON.stringify(updatedUser));

      return _mockResponse({ user: updatedUser });
    },

    deleteMe() {
      return Auth.deleteAccount();
    },
  };

  // ── Itens ───────────────────────────────────────────────────
  const Items = {
    list(filters = {}) {
      let items = _getItems();

      if (filters.category && filters.category !== 'all') {
        items = items.filter(item => item.category === filters.category);
      }

      if (filters.search) {
        const search = filters.search.toLowerCase();
        items = items.filter(item =>
          item.title.toLowerCase().includes(search) ||
          item.description.toLowerCase().includes(search)
        );
      }

      if (filters.status !== 'all') {
        items = items.filter(item => item.status === 'disponivel');
      }

      return _mockResponse({ items, total: items.length });
    },

    listMine() {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const items = _getItems().filter(item => item.donor_id === currentUser.id);
      return _mockResponse({ items });
    },

    getById(id) {
      const items = _getItems();
      const item = items.find(i => i.id == id);
      
      if (!item) {
        return _mockError('Item não encontrado', 404);
      }

      return _mockResponse({ item });
    },

    getByCategory(category) {
      const items = _getItems().filter(item => 
        item.category === category && item.status === 'disponivel'
      );
      return _mockResponse({ items });
    },

    getWhatsAppContact(id) {
      const item = _getItems().find(i => i.id == id);
      if (!item) {
        return _mockError('Item não encontrado', 404);
      }

      return _mockResponse({ 
        phone: item.donor?.phone || '(21) 99999-9999',
        message: `Olá! Vi seu item "${item.title}" no DoaFácil e tenho interesse.`
      });
    },

    create(data) {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const items = _getItems();
      const newItem = {
        id: Date.now(),
        ...data,
        donor_id: currentUser.id,
        donor: {
          name: currentUser.name,
          location: currentUser.bairro || currentUser.address,
          verified: currentUser.verified
        },
        status: 'disponivel',
        created_at: new Date().toISOString()
      };

      items.push(newItem);
      _saveItems(items);

      return _mockResponse({ item: newItem });
    },

    createWithImages(formData) {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const items = _getItems();
      const newItem = {
        id: Date.now(),
        title: 'Novo Item',
        category: 'outros',
        condition: 'bom',
        description: 'Item adicionado',
        images: ['./assets/img/items/item1.jpg'],
        donor_id: currentUser.id,
        donor: {
          name: currentUser.name,
          location: currentUser.bairro || currentUser.address,
          verified: currentUser.verified
        },
        status: 'disponivel',
        created_at: new Date().toISOString()
      };

      items.push(newItem);
      _saveItems(items);

      return _mockResponse({ item: newItem });
    },

    update(id, data) {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const items = _getItems();
      const index = items.findIndex(i => i.id == id);

      if (index === -1) {
        return _mockError('Item não encontrado', 404);
      }

      if (items[index].donor_id !== currentUser.id) {
        return _mockError('Sem permissão', 403);
      }

      items[index] = { ...items[index], ...data };
      _saveItems(items);

      return _mockResponse({ item: items[index] });
    },

    updateWithImages(id, formData) {
      return this.update(id, {});
    },

    delete(id) {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const items = _getItems();
      const index = items.findIndex(i => i.id == id);

      if (index === -1) {
        return _mockError('Item não encontrado', 404);
      }

      if (items[index].donor_id !== currentUser.id) {
        return _mockError('Sem permissão', 403);
      }

      items.splice(index, 1);
      _saveItems(items);

      return _mockResponse({ message: 'Item excluído' });
    },
  };

  // ── Reservas ────────────────────────────────────────────────
  const Reservations = {
    create(itemId, message = '') {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const items = _getItems();
      const item = items.find(i => i.id == itemId);

      if (!item) {
        return _mockError('Item não encontrado', 404);
      }

      if (item.status !== 'disponivel') {
        return _mockError('Item não está disponível', 400);
      }

      const reservations = _getReservations();
      const newReservation = {
        id: Date.now(),
        item_id: item.id,
        item,
        user_id: currentUser.id,
        receiver: currentUser,
        donor_id: item.donor_id,
        donor: item.donor,
        message,
        status: 'pendente',
        created_at: new Date().toISOString()
      };

      reservations.push(newReservation);
      _saveReservations(reservations);

      const itemIndex = items.findIndex(i => i.id == itemId);
      items[itemIndex].status = 'reservado';
      _saveItems(items);

      return _mockResponse({ reservation: newReservation });
    },

    getReceived() {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const reservations = _getReservations().filter(r => r.user_id === currentUser.id);
      return _mockResponse({ reservations });
    },

    getDonated() {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const reservations = _getReservations().filter(r => r.donor_id === currentUser.id);
      return _mockResponse({ reservations });
    },

    getById(id) {
      const reservation = _getReservations().find(r => r.id == id);
      if (!reservation) {
        return _mockError('Reserva não encontrada', 404);
      }
      return _mockResponse({ reservation });
    },

    complete(id) {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const reservations = _getReservations();
      const index = reservations.findIndex(r => r.id == id);

      if (index === -1) {
        return _mockError('Reserva não encontrada', 404);
      }

      reservations[index].status = 'concluida';
      _saveReservations(reservations);

      const items = _getItems();
      const itemIndex = items.findIndex(i => i.id == reservations[index].item_id);
      if (itemIndex !== -1) {
        items[itemIndex].status = 'doado';
        _saveItems(items);
      }

      return _mockResponse({ reservation: reservations[index] });
    },

    cancel(id) {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const reservations = _getReservations();
      const index = reservations.findIndex(r => r.id == id);

      if (index === -1) {
        return _mockError('Reserva não encontrada', 404);
      }

      reservations[index].status = 'cancelada';
      _saveReservations(reservations);

      const items = _getItems();
      const itemIndex = items.findIndex(i => i.id == reservations[index].item_id);
      if (itemIndex !== -1) {
        items[itemIndex].status = 'disponivel';
        _saveItems(items);
      }

      return _mockResponse({ reservation: reservations[index] });
    },

    updateStatus(id, status) {
      const reservations = _getReservations();
      const index = reservations.findIndex(r => r.id == id);

      if (index === -1) {
        return _mockError('Reserva não encontrada', 404);
      }

      reservations[index].status = status;
      _saveReservations(reservations);

      return _mockResponse({ reservation: reservations[index] });
    },
  };

  // ── Histórico ───────────────────────────────────────────────
  const History = {
    getMine() {
      const currentUser = _getCurrentUser();
      if (!currentUser) {
        return _mockError('Não autenticado', 401);
      }

      const allItems = _getItems();
      const reservations = _getReservations();

      // Itens doados pelo usuário atual
      const donated = allItems
        .filter(item => item.donor_id === currentUser.id)
        .map(item => ({
          ...item,
          receiver: 'Receptor',
          reservation_date: item.created_at
        }));

      // Itens recebidos (reservas concluídas onde o usuário é receptor)
      const received = reservations
        .filter(r => r.user_id === currentUser.id && r.status === 'concluida')
        .map(res => {
          const item = allItems.find(i => i.id === res.item_id);
          return {
            ...item,
            donor: item?.donor?.name || 'Doador',
            reservation_date: res.created_at,
            status: res.status
          };
        });

      const summary = {
        donated: donated.length,
        received: received.length,
        is_recurrent: donated.length >= 3
      };

      return _mockResponse({ 
        user: currentUser, 
        summary, 
        donated, 
        received 
      });
    },
  };

  return { Auth, Users, Items, Reservations, History };
})();

window.DoaFacilAPI = DoaFacilAPI;


