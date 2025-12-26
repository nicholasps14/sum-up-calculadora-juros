document.addEventListener('DOMContentLoaded', function() {
    const valorInput = document.getElementById('valorInicial');
    const parcelamentoSelect = document.getElementById('parcelamento');
    const optionButtons = document.querySelectorAll('.option-btn');
    const clientePagaEl = document.getElementById('clientePaga');
    const voceRecebeEl = document.getElementById('voceRecebe');
    const taxaInfoEl = document.getElementById('taxaInfo');

    let repassarTaxa = 'sim';

    function formatCurrency(value) {
        return 'R$ ' + value.toFixed(2).replace('.', ',');
    }

    function getTaxaPercentual() {
        const selectedOption = parcelamentoSelect.options[parcelamentoSelect.selectedIndex];
        return parseFloat(selectedOption.dataset.taxa);
    }

    function parseValor(value) {
        // Replace comma with dot for parsing
        const normalized = value.replace(',', '.');
        return parseFloat(normalized) || 0;
    }

    function calculate() {
        const valorInicial = parseValor(valorInput.value);
        const taxa = getTaxaPercentual();

        let clientePaga, voceRecebe;

        if (repassarTaxa === 'nao') {
            // Customer pays the initial value, seller absorbs the fee
            clientePaga = valorInicial;
            voceRecebe = valorInicial * (1 - taxa / 100);
        } else {
            // Seller wants to receive the initial value, customer pays more
            // Formula: clientePaga = valorInicial / (1 - taxa/100)
            voceRecebe = valorInicial;
            clientePaga = valorInicial / (1 - taxa / 100);
        }

        clientePagaEl.textContent = formatCurrency(clientePaga);
        voceRecebeEl.textContent = formatCurrency(voceRecebe);
        taxaInfoEl.textContent = taxa > 0 ? taxa + '%' : '-';
    }

    // Event listeners
    valorInput.addEventListener('input', calculate);
    parcelamentoSelect.addEventListener('change', calculate);

    optionButtons.forEach(button => {
        button.addEventListener('click', function() {
            optionButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            repassarTaxa = this.dataset.value;
            calculate();
        });
    });

    // Initial calculation
    calculate();
});
