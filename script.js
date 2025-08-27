// Mattress data from the table
const mattressData = {
    single: [
        { size: '72 x 30', price4: 4125, price5: 4590, price6: 5040 },
        { size: '72 x 35', price4: 4813, price5: 5355, price6: 5880 },
        { size: '72 x 36', price4: 4950, price5: 5508, price6: 6048 },
        // Add more rows for single
    ],
    double: [
        { size: '72 x 42', price4: 5775, price5: 6426, price6: 7056 },
        { size: '72 x 48', price4: 6600, price5: 7344, price6: 8064 },
        // Add more rows for double
    ],
    queen: [
        { size: '72 x 60', price4: 8250, price5: 9180, price6: 10080 },
        { size: '78 x 60', price4: 8938, price5: 9945, price6: 10920 },
        // Add more rows for queen
    ],
    king: [
        { size: '72 x 72', price4: 9900, price5: 11016, price6: 12096 },
        { size: '78 x 72', price4: 10725, price5: 11934, price6: 13104 },
        // Add more rows for king
    ]
};

// Elements
const mattressTypeSelect = document.getElementById('mattressType');
const mattressSizeSelect = document.getElementById('mattressSize');
const priceDisplay = document.getElementById('priceDisplay');
const selectedSize = document.getElementById('selectedSize');
const price4Display = document.getElementById('price4Display');
const price5Display = document.getElementById('price5Display');
const price6Display = document.getElementById('price6Display');
const finalPriceDisplay = document.getElementById('selectedPriceDisplay');
const finalPrice = document.getElementById('finalPrice');

// Event listener for mattress type selection
mattressTypeSelect.addEventListener('change', function() {
    const selectedType = mattressTypeSelect.value;

    // Reset the size dropdown
    mattressSizeSelect.innerHTML = '<option value="" disabled selected>Select Size</option>';
    mattressSizeSelect.disabled = false;

    // Populate the size dropdown based on the selected type
    mattressData[selectedType].forEach(item => {
        const option = document.createElement('option');
        option.value = item.size;
        option.textContent = item.size;
        mattressSizeSelect.appendChild(option);
    });
});

// Event listener for mattress size selection
mattressSizeSelect.addEventListener('change', function() {
    const selectedType = mattressTypeSelect.value;
    const selectedSizeValue = mattressSizeSelect.value;

    // Find the selected mattress data
    const selectedMattress = mattressData[selectedType].find(item => item.size === selectedSizeValue);

    // Display the prices and enable the price selection
    selectedSize.textContent = selectedMattress.size;
    price4Display.textContent = selectedMattress.price4;
    price5Display.textContent = selectedMattress.price5;
    price6Display.textContent = selectedMattress.price6;

    priceDisplay.classList.remove('hidden');
    finalPriceDisplay.classList.add('hidden');
});

// Event listener for price selection
document.querySelectorAll('input[name="price"]').forEach(priceOption => {
    priceOption.addEventListener('change', function() {
        let selectedType = mattressTypeSelect.value;
        let selectedSizeValue = mattressSizeSelect.value;
        let selectedPrice;

        const selectedMattress = mattressData[selectedType].find(item => item.size === selectedSizeValue);

        // Determine which price was selected
        if (priceOption.value === 'price4') {
            selectedPrice = selectedMattress.price4;
        } else if (priceOption.value === 'price5') {
            selectedPrice = selectedMattress.price5;
        } else if (priceOption.value === 'price6') {
            selectedPrice = selectedMattress.price6;
        }

        // Display the selected price
        finalPrice.textContent = selectedPrice;
        finalPriceDisplay.classList.remove('hidden');
    });
});
