/**
 * SISTEMA DE CADASTRO DE USUÁRIOS
 * Script principal com validações, máscaras e integração preparada para backend
 * Desenvolvido para portfólio - código profissional e comentado
 */

// =============================================
// CONFIGURAÇÃO INICIAL E SELEÇÃO DE ELEMENTOS
// =============================================

// Elementos do DOM - selecionamos todos os elementos necessários
const form = document.getElementById('cadastroForm');          // Formulário principal
const modal = document.getElementById('successModal');        // Modal de sucesso
const inputs = document.querySelectorAll('input');            // Todos os campos de input
const submitBtn = document.querySelector('.btn-submit');      // Botão de enviar
const btnText = document.querySelector('.btn-text');          // Texto do botão (para animação)

// =============================================
// MÁSCARAS PARA CAMPOS DE FORMULÁRIO
// =============================================

/**
 * MÁSCARA PARA CPF - Formata automaticamente no formato 000.000.000-00
 * Ouvinte de evento 'input' - executa toda vez que o usuário digita
 */
document.getElementById('cpf').addEventListener('input', function(e) {
    // Remove tudo que não é número usando regex \D (non-digit)
    let value = e.target.value.replace(/\D/g, '');
    
    // Aplica a formatação apenas se tiver até 11 dígitos (tamanho do CPF)
    if (value.length <= 11) {
        value = value.replace(/(\d{3})(\d)/, '$1.$2');        // 123.456789...
        value = value.replace(/(\d{3})(\d)/, '$1.$2');        // 123.456.789...
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');  // 123.456.789-00
    }
    
    // Atualiza o valor do campo com a formatação aplicada
    e.target.value = value;
});

/**
 * MÁSCARA PARA TELEFONE - Formata automaticamente no formato (11) 99999-9999
 */
document.getElementById('telefone').addEventListener('input', function(e) {
    // Remove caracteres não numéricos
    let value = e.target.value.replace(/\D/g, '');
    
    // Aplica formatação para telefones de 10 ou 11 dígitos
    if (value.length <= 11) {
        value = value.replace(/(\d{2})(\d)/, '($1) $2');      // (11) 999999999
        value = value.replace(/(\d{5})(\d)/, '$1-$2');        // (11) 99999-9999
    }
    
    e.target.value = value;
});

// =============================================
// SISTEMA DE VALIDAÇÃO EM TEMPO REAL
// =============================================

/**
 * CONFIGURAÇÃO DE VALIDAÇÃO PARA TODOS OS CAMPOS
 * Para cada input, adicionamos ouvintes de eventos
 */
inputs.forEach(input => {
    // 'blur' - quando o campo perde o foco (usuário sai do campo)
    input.addEventListener('blur', function() {
        validateField(this);  // 'this' refere-se ao input atual
    });
    
    // 'input' - quando o usuário digita algo no campo
    input.addEventListener('input', function() {
        clearValidation(this); // Limpa validações anteriores enquanto digita
    });
});

/**
 * FUNÇÃO PRINCIPAL DE VALIDAÇÃO DE CAMPO
 * @param {HTMLInputElement} field - Campo input a ser validado
 * @returns {boolean} - True se válido, False se inválido
 */
function validateField(field) {
    // Elemento de mensagem de erro específico para este campo
    const errorElement = document.getElementById(field.id + 'Error');
    
    // SWITCH para diferentes tipos de validação baseado no ID do campo
    switch(field.id) {
        case 'nome':
            // Nome deve ter pelo menos 3 caracteres (trim remove espaços extras)
            if (field.value.trim().length < 3) {
                showError(field, errorElement);
                return false;
            }
            break;
            
        case 'cpf':
            // Remove formatação e valida se tem 11 dígitos e estrutura básica
            const cpf = field.value.replace(/\D/g, '');
            if (cpf.length !== 11 || !validateCPF(cpf)) {
                showError(field, errorElement);
                return false;
            }
            break;
            
        case 'nascimento':
            const date = new Date(field.value);       // Data informada
            const today = new Date();                 // Data atual
            const minDate = new Date();               // Data mínima (120 anos atrás)
            minDate.setFullYear(minDate.getFullYear() - 120);
            
            // Validações: não pode ser data futura, vazia ou muito antiga
            if (date >= today || field.value === '' || date < minDate) {
                showError(field, errorElement);
                return false;
            }
            break;
            
        case 'telefone':
            // Telefone deve ter 10 ou 11 dígitos (com DDD)
            const phone = field.value.replace(/\D/g, '');
            if (phone.length < 10 || phone.length > 11) {
                showError(field, errorElement);
                return false;
            }
            break;
            
        case 'email':
            // Regex básico para validar formato de email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(field.value)) {
                showError(field, errorElement);
                return false;
            }
            break;
    }
    
    // Se passou em todas as validações, marca como válido
    showValid(field, errorElement);
    return true;
}

/**
 * MOSTRA ERRO NO CAMPO - Aplica estilos de erro
 * @param {HTMLInputElement} field - Campo input
 * @param {HTMLElement} errorElement - Elemento da mensagem de erro
 */
function showError(field, errorElement) {
    field.classList.remove('valid');      // Remove classe de válido
    field.classList.add('invalid');       // Adiciona classe de inválido
    errorElement.style.display = 'block'; // Mostra mensagem de erro
}

/**
 * MOSTRA CAMPO VÁLIDO - Aplica estilos de sucesso
 * @param {HTMLInputElement} field - Campo input  
 * @param {HTMLElement} errorElement - Elemento da mensagem de erro
 */
function showValid(field, errorElement) {
    field.classList.remove('invalid');    // Remove classe de inválido
    field.classList.add('valid');         // Adiciona classe de válido
    errorElement.style.display = 'none';  // Esconde mensagem de erro
}

/**
 * LIMPA VALIDAÇÃO - Remove estados de validação do campo
 * @param {HTMLInputElement} field - Campo input
 */
function clearValidation(field) {
    // Remove classes de validação visual
    field.classList.remove('invalid', 'valid');
    
    // Esconde mensagem de erro
    const errorElement = document.getElementById(field.id + 'Error');
    errorElement.style.display = 'none';
}

/**
 * VALIDAÇÃO BÁSICA DE CPF - Verifica estrutura (para portfólio)
 * EM PRODUÇÃO: Implementar algoritmo completo de validação de CPF
 * @param {string} cpf - CPF sem formatação (apenas números)
 * @returns {boolean} - True se estrutura básica é válida
 */
function validateCPF(cpf) {
    // Verifica se tem exatamente 11 dígitos
    if (cpf.length !== 11) return false;
    
    // Verifica se são apenas números
    // EM PRODUÇÃO: Adicionar cálculo dos dígitos verificadores aqui
    return /^\d+$/.test(cpf);
}

// =============================================
// CONTROLE DE ENVIO DO FORMULÁRIO
// =============================================

/**
 * OUVIDOR DE EVENTO DE SUBMIT DO FORMULÁRIO
 * Intercepta o envio padrão para aplicar nossas validações
 */
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede envio padrão do formulário
    
    // Valida todos os campos antes do envio
    let isValid = true;
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false; // Se algum campo for inválido, marca como false
        }
    });
    
    // Se todos os campos são válidos, processa o envio
    if (isValid) {
        // Mostra efeito de loading no botão
        submitBtn.classList.add('loading');
        
        // Prepara dados para envio (simulando objeto que iria para API)
        const formData = {
            nome: document.getElementById('nome').value.trim(),
            cpf: document.getElementById('cpf').value,
            nascimento: document.getElementById('nascimento').value,
            telefone: document.getElementById('telefone').value,
            email: document.getElementById('email').value.trim(),
            timestamp: new Date().toISOString(), // Data/hora do cadastro
            id: generateId() // ID único para o usuário
        };
        
        // 📍 PONTO DE INTEGRAÇÃO: Aqui os dados estão prontos para enviar para backend
        console.log('📦 Dados preparados para API:', formData);
        
        // Simulação de chamada assíncrona para API (2 segundos)
        setTimeout(() => {
            // Remove efeito de loading
            submitBtn.classList.remove('loading');
            
            // Mostra modal de sucesso
            showModal();
            
            // Limpa formulário para novo cadastro
            resetForm();
            
            // 📍 PONTO DE INTEGRAÇÃO: Descomente a linha abaixo para enviar para backend real
            // enviarParaBackend(formData);
            
        }, 2000); // Simula delay de rede/processamento
    }
});

/**
 * GERA ID ÚNICO PARA USUÁRIO - Simulação de ID de banco de dados
 * @returns {string} - ID único no formato USER_TIMESTAMP_RANDOM
 */
function generateId() {
    return 'USER_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// =============================================
// INTEGRAÇÃO COM BACKEND (PRONTA PARA USO)
// =============================================

/**
 * FUNÇÃO PARA ENVIAR DADOS PARA BACKEND REAL
 * @param {Object} dados - Objeto com dados do usuário
 * 
 * COMO USAR:
 * 1. Descomente a chamada desta função no evento de submit
 * 2. Configure a URL da sua API
 * 3. Configure headers (Content-Type, Authorization, etc.)
 * 4. Trate as respostas de sucesso e erro
 */
function enviarParaBackend(dados) {
    // Exemplo de chamada fetch para API REST
    fetch('https://sua-api.com/usuarios', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer seu-token-aqui' // Para APIs protegidas
        },
        body: JSON.stringify(dados) // Converte objeto para JSON
    })
    .then(response => {
        // Verifica se a resposta HTTP é OK (status 200-299)
        if (!response.ok) {
            throw new Error('Erro na requisição: ' + response.status);
        }
        return response.json(); // Converte resposta para JSON
    })
    .then(data => {
        // Sucesso - usuário cadastrado no backend
        console.log('✅ Usuário cadastrado com sucesso:', data);
        showModal();    // Mostra modal de sucesso
        resetForm();    // Limpa formulário
    })
    .catch(error => {
        // Erro - falha na comunicação com backend
        console.error('❌ Erro ao cadastrar usuário:', error);
        alert('Erro ao cadastrar usuário. Tente novamente.');
        submitBtn.classList.remove('loading'); // Remove loading
    });
}

// =============================================
// CONTROLE DO MODAL DE SUCESSO
// =============================================

/**
 * MOSTRA MODAL DE SUCESSO
 */
function showModal() {
    modal.style.display = 'flex'; // Muda display para flex (centraliza)
}

/**
 * FECHA MODAL DE SUCESSO
 */
function closeModal() {
    modal.style.display = 'none'; // Esconde modal
}

/**
 * RESETA FORMULÁRIO - Limpa todos os campos e validações
 */
function resetForm() {
    form.reset(); // Método nativo que limpa todos os campos
    
    // Limpa validações visuais de cada campo
    inputs.forEach(input => {
        clearValidation(input);
    });
}

// =============================================
// EVENTOS ADICIONAIS PARA MELHOR UX
// =============================================

/**
 * FECHAR MODAL CLICANDO FORA DO CONTEÚDO
 * Verifica se o clique foi no fundo escuro (modal) e não no conteúdo
 */
modal.addEventListener('click', function(e) {
    if (e.target === modal) {
        closeModal();
    }
});

/**
 * FECHAR MODAL COM TECLA ESC
 * Melhora acessibilidade - usuário pode fechar com teclado
 */
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

/**
 * FOCO AUTOMÁTICO NO PRIMEIRO CAMPO
 * Quando a página carrega, foca automaticamente no campo "nome"
 * Melhora UX - usuário pode começar a digitar imediatamente
 */
window.addEventListener('load', function() {
    document.getElementById('nome').focus();
});

// =============================================
// COMENTÁRIOS PARA DESENVOLVIMENTO FUTURO
// =============================================

/*
ÁREAS PARA MELHORIAS FUTURAS:

1. VALIDAÇÃO DE CPF COMPLETA
   - Implementar algoritmo real de validação com dígitos verificadores

2. INTEGRAÇÃO COM BACKEND
   - Configurar URL real da API
   - Implementar sistema de autenticação
   - Adicionar tratamento de erros específicos

3. MELHORIAS DE ACESSIBILIDADE
   - Adicionar ARIA-labels
   - Melhorar navegação por teclado
   - Screen reader friendly

4. FUNCIONALIDADES EXTRAS
   - Busca de CEP automática
   - Upload de foto do usuário
   - Validação de senha forte
   - Confirmação de email

5. OTIMIZAÇÕES
   - Debounce nas validações em tempo real
   - Cache de elementos DOM
   - Lazy loading de recursos
*/

console.log('✅ Sistema de cadastro carregado e pronto para uso!');