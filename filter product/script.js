document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-container');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const productItems = document.querySelectorAll('.product-item');
    const searchBtn = document.getElementById('search-btn');

    let selectedCategory = 'all products'; // Default category is "All Products"

    // Function to filter products based on search and category
    function filterProducts() {
        const searchValue = searchInput.value.toLowerCase();

        productItems.forEach(item => {
            const title = item.querySelector('h3').textContent.toLowerCase();
            const description = item.querySelector('p').textContent.toLowerCase();
            const category = item.dataset.category.toLowerCase();

            // Check if the product matches the search and category
            const matchesSearch = title.includes(searchValue) || searchValue === '' || description.includes(searchValue);
            const matchesCategory = selectedCategory === 'all products' || category === selectedCategory;

            if (matchesSearch && matchesCategory) {
                item.style.display = 'block';  // Show the item
            } else {
                item.style.display = 'none';   // Hide the item
            }
        });
    }

    // Set the active category when a category button is clicked
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove the "active" class from all category buttons
            categoryBtns.forEach(button => button.classList.remove('active'));

            // Add "active" class to the clicked button
            btn.classList.add('active');
            
            // Set the selected category
            selectedCategory = btn.textContent.toLowerCase();
            
            // Filter products based on category and search term
            filterProducts();
        });
    });

    // Event listener for the search button
    searchBtn.addEventListener('click', filterProducts);

    // Event listener for keyup on the search input (real-time filtering)
    searchInput.addEventListener('keyup', filterProducts);

    // Initialize filter when the page loads (show all products by default)
    filterProducts();
});
