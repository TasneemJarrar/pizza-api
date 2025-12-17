const xhr = new XMLHttpRequest();
xhr.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza");
xhr.send();
xhr.onreadystatechange = function () {
  if (xhr.readyState == 4) {
    const response = JSON.parse(xhr.responseText);
    const count = response.count;
    const data = response.recipes;

    const result = data
      .map((recipe) => {
        return `
      <div class="col-lg-6 mb-3">
        <div class="card d-flex flex-column p-3 border-0 shadow-sm rounded-4">
          <div class="recipe-img d-flex justify-content-center align-items-center rounded-4">
            <img src='${recipe.image_url}' class="w-100 rounded-4" />
          </div>
          <p class="fs-4 fw-semibold d-flex justify-content-start">${recipe.title}</p>
        </div>
      </div>
      `;
      })
      .join(" ");

    document.querySelector(".recipes .row").innerHTML = result;
    console.log(result);
  }
};
