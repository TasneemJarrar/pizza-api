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
      <div class="col-lg-6 mb-4">
        <div class="card p-4 border-0 shadow-sm rounded-4">
          <div class="recipe-img d-flex justify-content-center align-items-center rounded-4">
            <img src='${recipe.image_url}' class="w-100 rounded-4" />
          </div>
          <div class="recipe-content d-flex flex-column gap-3 mt-3">
            <p class="fw-semibold">${recipe.title}</p>
            <div class="d-flex gap-3 align-items-center">
              <span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
                    <g fill="none">
                      <path
                        d="m12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035q-.016-.005-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427q-.004-.016-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093q.019.005.029-.008l.004-.014l-.034-.614q-.005-.018-.02-.022m-.715.002a.02.02 0 0 0-.027.006l-.006.014l-.034.614q.001.018.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z" />
                      <path fill="#000"
                        d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12S6.477 2 12 2m0 2a8 8 0 1 0 0 16a8 8 0 0 0 0-16m0 2a1 1 0 0 1 .993.883L13 7v4.586l2.707 2.707a1 1 0 0 1-1.32 1.497l-.094-.083l-3-3a1 1 0 0 1-.284-.576L11 12V7a1 1 0 0 1 1-1" />
                    </g>
                  </svg> 30 min</span>
              <span><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
                    <path fill="none" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M6 13.85A4 4 0 0 1 7.4 6a5 5 0 0 1 9.2 0a4 4 0 0 1 1.4 7.85V21H6ZM6 17h12" />
                  </svg> easy</span>
            </div>
            <button type="button" class="btn btn_danger">View Recipe</button>
          </div>
        </div>
      </div>
      `;
      })
      .join(" ");

    document.querySelector(".recipes .row").innerHTML = result;
    console.log(result);
  }
};
