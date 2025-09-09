// Recipe Generator JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set default theme
    document.body.className = 'theme-classic';
    
    // Add event listeners
    setupEventListeners();
    
    // Setup drag and drop for existing items
    setupInitialDragAndDrop();
    
    // Initialize with sample data
    updatePreview();
}

function setupInitialDragAndDrop() {
    // Setup drag and drop for existing ingredient and instruction items
    const existingItems = document.querySelectorAll('.ingredient-item, .instruction-item');
    existingItems.forEach(item => {
        setupDragAndDrop(item);
    });
}

function setupEventListeners() {
    // Form inputs for live preview
    const inputs = ['recipe-name', 'prep-time', 'cook-time', 'servings'];
    inputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', updatePreview);
        }
    });
    
    // Ingredient and instruction inputs (delegated event handling)
    document.addEventListener('input', function(e) {
        if (e.target.classList.contains('ingredient-input') || 
            e.target.classList.contains('instruction-input')) {
            updatePreview();
        }
    });
    
    // Add ingredient button
    document.getElementById('add-ingredient').addEventListener('click', addIngredient);
    
    // Add instruction button
    document.getElementById('add-instruction').addEventListener('click', addInstruction);
    
    // Theme selector
    document.getElementById('theme-select').addEventListener('change', changeTheme);
    
    // Print button
    document.getElementById('print-recipe').addEventListener('click', printRecipe);
}

// Add new ingredient input
function addIngredient() {
    const ingredientsList = document.getElementById('ingredients-list');
    const newIngredient = document.createElement('div');
    newIngredient.className = 'ingredient-item';
    newIngredient.innerHTML = `
        <div class="drag-handle" title="Drag to reorder">⋮⋮</div>
        <input type="text" class="ingredient-input" placeholder="1 cup flour">
        <button type="button" class="remove-btn" onclick="removeIngredient(this)">Remove</button>
    `;
    ingredientsList.appendChild(newIngredient);
    
    // Focus on the new input
    const newInput = newIngredient.querySelector('.ingredient-input');
    newInput.focus();
    
    // Add event listener for live preview
    newInput.addEventListener('input', updatePreview);
    
    // Add drag and drop event listeners
    setupDragAndDrop(newIngredient);
}

// Remove ingredient
function removeIngredient(button) {
    const ingredientsList = document.getElementById('ingredients-list');
    if (ingredientsList.children.length > 1) {
        const item = button.parentElement;
        item.classList.add('removing');
        
        // Focus management - move focus to previous or next input
        const allInputs = Array.from(document.querySelectorAll('.ingredient-input'));
        const currentInput = item.querySelector('.ingredient-input');
        const currentIndex = allInputs.indexOf(currentInput);
        
        setTimeout(() => {
            item.remove();
            updatePreview();
            
            // Focus on the nearest remaining input
            const remainingInputs = document.querySelectorAll('.ingredient-input');
            if (remainingInputs.length > 0) {
                const targetIndex = Math.min(currentIndex, remainingInputs.length - 1);
                remainingInputs[targetIndex].focus();
            }
        }, 300);
    }
}

// Add new instruction input
function addInstruction() {
    const instructionsList = document.getElementById('instructions-list');
    const newInstruction = document.createElement('div');
    newInstruction.className = 'instruction-item';
    newInstruction.innerHTML = `
        <div class="drag-handle" title="Drag to reorder">⋮⋮</div>
        <textarea class="instruction-input" placeholder="Mix all ingredients together..."></textarea>
        <button type="button" class="remove-btn" onclick="removeInstruction(this)">Remove</button>
    `;
    instructionsList.appendChild(newInstruction);
    
    // Focus on the new textarea
    const newTextarea = newInstruction.querySelector('.instruction-input');
    newTextarea.focus();
    
    // Add event listener for live preview
    newTextarea.addEventListener('input', updatePreview);
    
    // Add drag and drop event listeners
    setupDragAndDrop(newInstruction);
}

// Remove instruction
function removeInstruction(button) {
    const instructionsList = document.getElementById('instructions-list');
    if (instructionsList.children.length > 1) {
        const item = button.parentElement;
        item.classList.add('removing');
        
        // Focus management - move focus to previous or next textarea
        const allTextareas = Array.from(document.querySelectorAll('.instruction-input'));
        const currentTextarea = item.querySelector('.instruction-input');
        const currentIndex = allTextareas.indexOf(currentTextarea);
        
        setTimeout(() => {
            item.remove();
            updatePreview();
            
            // Focus on the nearest remaining textarea
            const remainingTextareas = document.querySelectorAll('.instruction-input');
            if (remainingTextareas.length > 0) {
                const targetIndex = Math.min(currentIndex, remainingTextareas.length - 1);
                remainingTextareas[targetIndex].focus();
            }
        }, 300);
    }
}

// Update live preview
function updatePreview() {
    // Update recipe name
    const recipeName = document.getElementById('recipe-name').value || 'Recipe Name';
    document.getElementById('preview-name').textContent = recipeName;
    
    // Update times and servings
    const prepTime = document.getElementById('prep-time').value || '0';
    const cookTime = document.getElementById('cook-time').value || '0';
    const servings = document.getElementById('servings').value || '0';
    
    document.getElementById('preview-prep').textContent = `Prep: ${prepTime} min`;
    document.getElementById('preview-cook').textContent = `Cook: ${cookTime} min`;
    document.getElementById('preview-servings').textContent = `Serves: ${servings}`;
    
    // Update ingredients
    updateIngredientsPreview();
    
    // Update instructions
    updateInstructionsPreview();
}

function updateIngredientsPreview() {
    const ingredientInputs = document.querySelectorAll('.ingredient-input');
    const previewList = document.getElementById('preview-ingredients');
    
    // Clear current list
    previewList.innerHTML = '';
    
    let hasIngredients = false;
    ingredientInputs.forEach(input => {
        const value = input.value.trim();
        if (value) {
            const li = document.createElement('li');
            li.textContent = value;
            previewList.appendChild(li);
            hasIngredients = true;
        }
    });
    
    // Show placeholder if no ingredients
    if (!hasIngredients) {
        const li = document.createElement('li');
        li.textContent = 'Add ingredients to see them here';
        li.style.fontStyle = 'italic';
        li.style.color = '#999';
        previewList.appendChild(li);
    }
}

function updateInstructionsPreview() {
    const instructionInputs = document.querySelectorAll('.instruction-input');
    const previewList = document.getElementById('preview-instructions');
    
    // Clear current list
    previewList.innerHTML = '';
    
    let hasInstructions = false;
    let stepNumber = 1;
    
    instructionInputs.forEach(input => {
        const value = input.value.trim();
        if (value) {
            const li = document.createElement('li');
            li.textContent = value;
            previewList.appendChild(li);
            hasInstructions = true;
            stepNumber++;
        }
    });
    
    // Show placeholder if no instructions
    if (!hasInstructions) {
        const li = document.createElement('li');
        li.textContent = 'Add instructions to see them here';
        li.style.fontStyle = 'italic';
        li.style.color = '#999';
        previewList.appendChild(li);
    }
}

// Drag and Drop Functionality
function setupDragAndDrop(element) {
    element.addEventListener('dragover', handleDragOver);
    element.addEventListener('drop', handleDrop);
    element.addEventListener('dragenter', handleDragEnter);
    element.addEventListener('dragleave', handleDragLeave);
    
    // Only the drag handle should be draggable
    const dragHandle = element.querySelector('.drag-handle');
    if (dragHandle) {
        dragHandle.draggable = true;
        dragHandle.addEventListener('dragstart', function(e) {
            draggedElement = element;
            element.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', element.outerHTML);
        });
        dragHandle.addEventListener('dragend', function(e) {
            element.classList.remove('dragging');
            
            // Clean up all drag-over classes
            const allItems = document.querySelectorAll('.ingredient-item, .instruction-item');
            allItems.forEach(item => {
                item.classList.remove('drag-over');
            });
            
            draggedElement = null;
        });
    }
}

let draggedElement = null;

function handleDragOver(e) {
    if (e.preventDefault) {
        e.preventDefault();
    }
    e.dataTransfer.dropEffect = 'move';
    return false;
}

function handleDragEnter(e) {
    if (this !== draggedElement) {
        const draggedParent = draggedElement.parentNode;
        const targetParent = this.parentNode;
        
        // Only show drag-over effect if dropping within the same section
        if (draggedParent === targetParent) {
            this.classList.add('drag-over');
        }
    }
}

function handleDragLeave(e) {
    this.classList.remove('drag-over');
}

function handleDrop(e) {
    if (e.stopPropagation) {
        e.stopPropagation();
    }
    
    if (this !== draggedElement) {
        const draggedParent = draggedElement.parentNode;
        const targetParent = this.parentNode;
        
        // Only allow dropping within the same section (ingredients with ingredients, instructions with instructions)
        if (draggedParent === targetParent) {
            const draggedIndex = Array.from(draggedParent.children).indexOf(draggedElement);
            const targetIndex = Array.from(targetParent.children).indexOf(this);
            
            if (draggedIndex < targetIndex) {
                targetParent.insertBefore(draggedElement, this.nextSibling);
            } else {
                targetParent.insertBefore(draggedElement, this);
            }
            
            updatePreview();
        }
    }
    
    return false;
}


// Change theme
function changeTheme() {
    const selectedTheme = document.getElementById('theme-select').value;
    document.body.className = `theme-${selectedTheme}`;
}

// Print recipe
function printRecipe() {
    // Validate that we have some content
    const recipeName = document.getElementById('recipe-name').value.trim();
    if (!recipeName) {
        alert('Please enter a recipe name before printing.');
        return;
    }
    
    // Check if we have at least one ingredient or instruction
    const hasIngredients = Array.from(document.querySelectorAll('.ingredient-input'))
        .some(input => input.value.trim());
    const hasInstructions = Array.from(document.querySelectorAll('.instruction-input'))
        .some(input => input.value.trim());
    
    if (!hasIngredients && !hasInstructions) {
        alert('Please add at least one ingredient or instruction before printing.');
        return;
    }
    
    // Trigger print
    window.print();
}

// Utility function to debounce rapid input changes
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced update preview with debouncing for better performance
const debouncedUpdatePreview = debounce(updatePreview, 150);

// Replace immediate updatePreview calls in event listeners with debounced version
function setupDebouncedEventListeners() {
    const inputs = ['recipe-name', 'prep-time', 'cook-time', 'servings'];
    inputs.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', debouncedUpdatePreview);
        }
    });
}

// Keyboard shortcuts and navigation
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + P for print
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        printRecipe();
    }
    
    // Ctrl/Cmd + I for add ingredient
    if ((e.ctrlKey || e.metaKey) && e.key === 'i') {
        e.preventDefault();
        addIngredient();
    }
    
    // Ctrl/Cmd + Enter for add instruction
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        addInstruction();
    }
    
    // Arrow key navigation between fields
    if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        navigateToNextField(e.target);
    }
    
    if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        navigateToPreviousField(e.target);
    }
});

// Navigate between form fields
function navigateToNextField(currentElement) {
    if (currentElement.classList.contains('ingredient-input')) {
        const allInputs = Array.from(document.querySelectorAll('.ingredient-input'));
        const currentIndex = allInputs.indexOf(currentElement);
        if (currentIndex < allInputs.length - 1) {
            allInputs[currentIndex + 1].focus();
        } else {
            // Move to first instruction
            const firstInstruction = document.querySelector('.instruction-input');
            if (firstInstruction) firstInstruction.focus();
        }
    } else if (currentElement.classList.contains('instruction-input')) {
        const allTextareas = Array.from(document.querySelectorAll('.instruction-input'));
        const currentIndex = allTextareas.indexOf(currentElement);
        if (currentIndex < allTextareas.length - 1) {
            allTextareas[currentIndex + 1].focus();
        }
    }
}

function navigateToPreviousField(currentElement) {
    if (currentElement.classList.contains('ingredient-input')) {
        const allInputs = Array.from(document.querySelectorAll('.ingredient-input'));
        const currentIndex = allInputs.indexOf(currentElement);
        if (currentIndex > 0) {
            allInputs[currentIndex - 1].focus();
        }
    } else if (currentElement.classList.contains('instruction-input')) {
        const allTextareas = Array.from(document.querySelectorAll('.instruction-input'));
        const currentIndex = allTextareas.indexOf(currentElement);
        if (currentIndex > 0) {
            allTextareas[currentIndex - 1].focus();
        } else {
            // Move to last ingredient
            const allInputs = document.querySelectorAll('.ingredient-input');
            if (allInputs.length > 0) {
                allInputs[allInputs.length - 1].focus();
            }
        }
    }
}

// Auto-resize textareas
document.addEventListener('input', function(e) {
    if (e.target.classList.contains('instruction-input')) {
        e.target.style.height = 'auto';
        e.target.style.height = e.target.scrollHeight + 'px';
    }
});

// Form validation helpers
function validateForm() {
    const recipeName = document.getElementById('recipe-name').value.trim();
    const prepTime = document.getElementById('prep-time').value;
    const cookTime = document.getElementById('cook-time').value;
    const servings = document.getElementById('servings').value;
    
    const errors = [];
    
    if (!recipeName) {
        errors.push('Recipe name is required');
    }
    
    if (prepTime && (prepTime < 0 || prepTime > 1440)) {
        errors.push('Prep time must be between 0 and 1440 minutes');
    }
    
    if (cookTime && (cookTime < 0 || cookTime > 1440)) {
        errors.push('Cook time must be between 0 and 1440 minutes');
    }
    
    if (servings && (servings < 1 || servings > 100)) {
        errors.push('Servings must be between 1 and 100');
    }
    
    return errors;
}

// Local storage for saving drafts
function saveToLocalStorage() {
    const recipeData = {
        name: document.getElementById('recipe-name').value,
        prepTime: document.getElementById('prep-time').value,
        cookTime: document.getElementById('cook-time').value,
        servings: document.getElementById('servings').value,
        ingredients: Array.from(document.querySelectorAll('.ingredient-input')).map(input => input.value),
        instructions: Array.from(document.querySelectorAll('.instruction-input')).map(input => input.value),
        theme: document.getElementById('theme-select').value
    };
    
    localStorage.setItem('recipeGenerator-draft', JSON.stringify(recipeData));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('recipeGenerator-draft');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            
            // Restore basic fields
            document.getElementById('recipe-name').value = data.name || '';
            document.getElementById('prep-time').value = data.prepTime || '';
            document.getElementById('cook-time').value = data.cookTime || '';
            document.getElementById('servings').value = data.servings || '';
            
            // Restore theme
            if (data.theme) {
                document.getElementById('theme-select').value = data.theme;
                changeTheme();
            }
            
            // Restore ingredients
            if (data.ingredients && data.ingredients.length > 0) {
                const ingredientsList = document.getElementById('ingredients-list');
                ingredientsList.innerHTML = '';
                
                data.ingredients.forEach((ingredient, index) => {
                    if (index === 0 || ingredient.trim()) {
                        addIngredient();
                        const inputs = document.querySelectorAll('.ingredient-input');
                        inputs[inputs.length - 1].value = ingredient;
                    }
                });
            }
            
            // Restore instructions
            if (data.instructions && data.instructions.length > 0) {
                const instructionsList = document.getElementById('instructions-list');
                instructionsList.innerHTML = '';
                
                data.instructions.forEach((instruction, index) => {
                    if (index === 0 || instruction.trim()) {
                        addInstruction();
                        const textareas = document.querySelectorAll('.instruction-input');
                        textareas[textareas.length - 1].value = instruction;
                    }
                });
            }
            
            updatePreview();
        } catch (e) {
            console.warn('Could not load saved recipe data:', e);
        }
    }
}

// Auto-save functionality
setInterval(saveToLocalStorage, 5000); // Save every 5 seconds

// Load saved data on page load
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
});