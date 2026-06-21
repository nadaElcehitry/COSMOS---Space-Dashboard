
var loadbtndate = document.querySelector("#load-date-btn");
var loadbtn = document.querySelector("#today-apod-btn");
let currentImageUrl = "";
var today = new Date();

var year = today.getFullYear();
var month = String(today.getMonth() + 1).padStart(2, "0");
var day = String(today.getDate()).padStart(2, "0");
var launchesSection = document.querySelector("#launches");

var todayDate = `${year}-${month}-${day}`;
var planetColors = {
  "Mercury": "#eab308",
  "Venus": "#f97316",
  "Earth": "#3b82f6",
  "Mars": "#ef4444",
  "Jupiter": "#fb923c",
  "Saturn": "#facc15",
  "Uranus": "#06b6d4",
  "Neptune": "#2563eb"
};
var planetTypes = {
  "Mercury": "Terrestrial",
  "Venus": "Terrestrial",
  "Earth": "Terrestrial",
  "Mars": "Terrestrial",
  "Jupiter": "Gas Giant",
  "Saturn": "Gas Giant",
  "Uranus": "Ice Giant",
  "Neptune": "Ice Giant"
};
document.querySelector("#apod-date-input").value = todayDate;

async function getTodaySpace(date) {

  document.querySelector("#apod-loading")
    .classList.remove("hidden");

  document.querySelector("#apod-image")
    .classList.add("hidden");
  document.querySelector("#title")
    .classList.remove("hidden");

  document.querySelector("#apod-title")
    .classList.add("hidden");

  document.querySelector("#detail")
    .classList.remove("hidden");

  document.querySelector("#apod-date-detail")
    .classList.add("hidden");
  document.querySelector("#explanation")
    .classList.remove("hidden");

  document.querySelector("#apod-explanation")
    .classList.add("hidden");
  document.querySelector("#info")
    .classList.remove("hidden");

  document.querySelector("#apod-date-info")
    .classList.add("hidden");

  try {

    var res = await fetch(
      date
        ? `https://api.nasa.gov/planetary/apod?api_key=HKlRtfYcDM6P7KfWDmybRFD9ma9MmO3lYexAGNO3&date=${date}`
        : `https://api.nasa.gov/planetary/apod?api_key=HKlRtfYcDM6P7KfWDmybRFD9ma9MmO3lYexAGNO3`
    );

    var data = await res.json();

    displayTodaySpace(data);

  }

  catch (error) {

    console.log(error);

  }

  finally {

    document.querySelector("#apod-loading")
      .classList.add("hidden");

    document.querySelector("#apod-image")
      .classList.remove("hidden");
    document.querySelector("#title")
      .classList.add("hidden");

    document.querySelector("#apod-title")
      .classList.remove("hidden");
    document.querySelector("#detail")
      .classList.add("hidden");

    document.querySelector("#apod-date-detail")
      .classList.remove("hidden");
    document.querySelector("#explanation")
      .classList.add("hidden");

    document.querySelector("#apod-explanation")
      .classList.remove("hidden");

    document.querySelector("#info")
      .classList.add("hidden");

    document.querySelector("#apod-date-info")
      .classList.remove("hidden");
  }

}


function formatDate(dateString) {
  var options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

function displayTodaySpace(data) {
  var formattedDate = formatDate(data.date);

  document.querySelector("#apod-date-label").innerHTML = formattedDate;
  document.querySelector("#apod-title")
    .innerHTML = data.title;

  document.querySelector("#apod-date")
    .innerHTML = `Astronomy Picture of the Day - ${formattedDate}`;

  document.querySelector("#apod-date-detail")
    .innerHTML = `<i class="far fa-calendar mr-2"></i>${formattedDate}`;

  document.querySelector("#apod-date-info")
    .innerHTML = formattedDate;

  document.querySelector("#apod-explanation")
    .innerHTML = data.explanation;

  document.querySelector("#apod-media-type")
    .innerHTML = data.media_type;

  document.querySelector("#apod-copyright")
    .innerHTML = data.copyright || "Public Domain";


  var imgElement =
    document.querySelector("#apod-image");

  if (data.media_type == "image") {

    imgElement.src = data.url;
    currentImageUrl = data.url;

  }

  else {

    imgElement.src = "";

    document.querySelector("#apod-explanation")
      .innerHTML =
      "This APOD entry contains a video.";

  }

}




getTodaySpace();
document.querySelector("#view-full-res-btn").addEventListener("click", () => {
  if (currentImageUrl) {
    window.open(currentImageUrl, "_blank");
  }
});



// start of navs and tabs of sidebar
// variable
var appSection = document.querySelectorAll(".app-section");
var btn = document.querySelectorAll(".nav-link") // nodelist
var toSpace = document.querySelector("#today-in-space");
var launches = document.querySelector("#launches");
var planets = document.querySelector("#planets");

// Events
for (var i = 0; i < btn.length; i++) {
  btn[i].addEventListener("click", function (e) {
    e.preventDefault();
    var clickedBtn = e.currentTarget;
    for (var k = 0; k < btn.length; k++) {
      btn[k].classList.remove("bg-blue-500/10", "text-blue-400");
      btn[k].classList.add("text-slate-300");
    }
    clickedBtn.classList.remove("text-slate-300", "hover:bg-slate-800");
    clickedBtn.classList.add("bg-blue-500/10", "text-blue-400");

    var dataValue = clickedBtn.getAttribute("data-section");
    for (var j = 0; j < appSection.length; j++) {
      var item = appSection[j];
      if (dataValue === "all" || item.getAttribute("data-section") === dataValue) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    }
  });
}
// end of navs and tabs  of sidebar

// start of section launches
//https://lldev.thespacedevs.com/2.3.0/launches/upcoming
async function getLaunches() {
  try {
    var res = await fetch("https://lldev.thespacedevs.com/2.3.0/launches/upcoming");
    var data = await res.json();

    var firstLaunch = data.results[0];
    updateLaunchDetails(firstLaunch);

    displayFirstLaunch(firstLaunch);
    displayAllLaunches(data.results);


  } catch (error) {
    console.log(error);
  }
}

function displayFirstLaunch(launch) {
  document.querySelector('#fol').innerHTML = launch.name;

  document.querySelector("#spanTitle")
    .innerHTML = launch.status.abbrev;

    document.querySelector("#desc")
    .innerHTML = launch.mission.description

  document.querySelector("#child")
    .innerHTML = launch.rocket.configuration.name
      document.querySelector("#space")
    .innerHTML = launch.launch_service_provider.name 
  var imgElement = document.querySelector("#featuredImage");
if (launch.image && launch.image.image_url) {
    imgElement.src = launch.image.image_url;
  } else {
    imgElement.src = './assets/images/launch-placeholder.png';
  }

  imgElement.onerror = function() {
    this.src = './assets/images/launch-placeholder.png';
  };
  
  imgElement.classList.remove("d-none");
}

function updateLaunchDetails(launch) {
  var dateObj = new Date(launch.net);
  document.querySelector("#launchDate").innerHTML = dateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }); document.querySelector("#launchTime").innerHTML = dateObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  document.querySelector("#launchLocation").innerHTML = launch.pad.location.name;
  document.querySelector("#launchCountry").innerHTML = launch.pad.location.country.name;

  var today = new Date();
  var timeDiff = dateObj - today;
  var daysLeft = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

  var countdownContainer = document.querySelector("#countdownContainer");

 if (daysLeft > 0) {
    document.querySelector("#daysCount").innerHTML = daysLeft;
    countdownContainer.classList.remove("hidden");
} else {
    countdownContainer.classList.add("hidden");
}
}
var grid = document.querySelector("#launches-grid");

function displayAllLaunches(launches) {

  var cartona = "";

  for (var i = 1; i < launches.length; i++) {
    var launch = launches[i];
    var dateObj = new Date(launch.net);

    var formattedDate = dateObj.toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric'
    });

    var formattedTime = dateObj.toLocaleTimeString('en-US', {
      hour: '2-digit', minute: '2-digit', hour12: false
    });
    cartona += `
 <div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
<img 
    src="${launch.image?.image_url || './assets/images/launch-placeholder.png'}"
    alt="${launch.name}"
    onerror="this.src='./assets/images/launch-placeholder.png'; this.onerror=null;"
    class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
/>
          <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                  ${launch.status ? launch.status.abbrev : "N/A"}
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
${launch.name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${launch.launch_service_provider ? launch.launch_service_provider.name : "Unknown"}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">
${formattedDate}
                  </span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">
${formattedTime} UTC                  </span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">
${launch.rocket && launch.rocket.configuration ? launch.rocket.configuration.name : "Unknown Rocket"}              </span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">
${launch.pad && launch.pad.location ? launch.pad.location.name : "Location TBD"}                  </span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
`    ;
  }

  document.querySelector("#launches-grid").innerHTML = cartona;
}

getLaunches();



//  end of section launches


// start of section planet 

async function getplanet() {
  try {
    var res = await fetch("https://solar-system-opendata-proxy.vercel.app/api/planets");
    var data = await res.json();

    displayplanet(data.bodies);
  } catch (error) {
    console.log(error);
  }
}

function displayplanet(allplanet) {
  var planets = allplanet;
  window.allPlanetsData = planets;

  var cartona = "";
  var tableCartona = ""; 
  for (var i = 0; i < planets.length; i++) {
    var item = planets[i];
var pColor = planetColors[item.englishName] || "#ffffff";
    cartona += `
          <div class="planet-card planet-item bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group" data-index="${i}">
            <img class="w-20 h-20 object-contain" src="./assets/images/${item.englishName.toLowerCase()}.png" />
            <h4 class="font-semibold text-center text-sm">${item.englishName}</h4>
          </div>
        `;
        tableCartona +=`
        <tr class="hover:bg-slate-800/30 transition-colors">
        <td class="px-6 py-4 sticky left-0 bg-slate-800 z-10">
          <div class="flex items-center space-x-3">
             <div class="w-8 h-8 rounded-full" style="background-color: ${pColor}"></div>
             <span class="font-semibold">${item.englishName}</span>
          </div>
        </td>
        <td class="px-6 py-4 text-slate-300 font-mono">${item.semimajorAxis ? (item.semimajorAxis / 149597870.7).toFixed(2) : '-'}</td>
        <td class="px-6 py-4 text-slate-300 font-mono">${item.meanRadius ? Math.round(item.meanRadius * 2).toLocaleString() : '-'}</td>
        <td class="px-6 py-4 text-slate-300 font-mono">${item.mass ? ( (item.mass.massValue * Math.pow(10, item.mass.massExponent - 24)) / 5.972 ).toFixed(3) : '-'}
</td></td>
        <td class="px-6 py-4 text-slate-300">${item.sideralOrbit ? (item.sideralOrbit >= 365.25 
    ? (item.sideralOrbit / 365.25).toFixed(1) + ' years' 
    : Math.round(item.sideralOrbit) + ' days') : '-'}</td>
        <td class="px-6 py-4 text-slate-300">${item.moons ? item.moons.length : 0}</td>
        <td class="px-6 py-4">
          <span class="px-2 py-1 rounded text-xs bg-slate-700/50">${planetTypes[item.englishName] || item.bodyType}</span>
        </td>
      </tr>
        `

  }

  document.querySelector("#planets-grid").innerHTML = cartona;
document.querySelector("#planet-comparison-tbody").innerHTML = tableCartona;
  if (planets.length > 0) {
    var earthIndex = planets.findIndex(p => p.englishName === "Earth");
    
    updatePlanetDetails(earthIndex !== -1 ? earthIndex : 0);
  }
  var cards = document.querySelectorAll('.planet-item');
  for (var i = 0; i < cards.length; i++) {
    cards[i].addEventListener('click', function () {
      var index = this.getAttribute('data-index');
      updatePlanetDetails(index);
    });
  }
}
getplanet();


function updatePlanetDetails(index) {
  var item = window.allPlanetsData[index];

  var cartona = ""; 

  cartona += `
        <div
            class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
            <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
              <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
                 <img src="./assets/images/${item.englishName.toLowerCase()}.png" class="w-64 h-64 object-contain" />
              </div>
              <div class="flex-1">
                <div class="flex items-center justify-between mb-3 md:mb-4">
                  <h3 id="planet-detail-name" class="text-2xl md:text-3xl font-space font-bold">
                    ${item.englishName}
                  </h3>
                  <button class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
                <p id="planet-detail-description"
                  class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                                      ${item.description}

                </p>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
              <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-ruler text-xs"></i>
                  <span class="text-xs">
                  Semimajor Axis
                  </span>
                </p>
                <p id="planet-distance" class="text-sm md:text-lg font-semibold">
${(item.semimajorAxis / 1000000).toFixed(1)}M km                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-circle"></i>
                  Mean Radius
                </p>
                <p id="planet-radius" class="text-lg font-semibold">
${item.meanRadius} km
            </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-weight"></i>
                  Mass
                </p>
                <p id="planet-mass" class="text-lg font-semibold">
${item.mass.massValue} × 10<sup>${item.mass.massExponent}</sup> kg                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-compress"></i>
                  Density
                </p>
                <p id="planet-density" class="text-lg font-semibold">
${item.density} g/cm&sup3;
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-sync-alt"></i>
                  Orbital Period
                </p>
                <p id="planet-orbital-period" class="text-lg font-semibold">
${item.sideralOrbit} days                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-redo"></i>
                  Rotation Period
                </p>
                <p id="planet-rotation" class="text-lg font-semibold">
${item.sideralRotation} hours                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-moon"></i>
                  Moons
                </p>
                <p id="planet-moons" class="text-lg font-semibold">
                ${item.moons ? item.moons.length : 0}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-arrows-alt-v"></i>
                  Gravity
                </p>
                <p id="planet-gravity" class="text-lg font-semibold">
${item.gravity} m/s&sup2;
                </p>
              </div>
            </div>
          </div>
          <div class="space-y-6">
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                Discovery Info
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovered By</span>
                  <span id="planet-discoverer" class="font-semibold text-right">${item.discoveredBy || "Known since antiquity"}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovery Date</span>
                  <span id="planet-discovery-date" class="font-semibold">${item.discoveryDate || "Ancient times"}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Body Type</span>
                  <span id="planet-body-type" class="font-semibold">${item.bodyType}</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Volume</span>
                  <span id="planet-volume" class="font-semibold">${item.vol.volValue} × 10<sup>${item.vol.volExponent}</sup> km&sup3</span>
                </div>
              </div>
            </div>
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                Quick Facts
              </h4>
              <ul id="planet-facts" class="space-y-3 text-sm">
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Mass: ${item.mass.massValue} × 10<sup>${item.mass.massExponent}</sup> kg</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Surface gravity: ${item.gravity} m/s&sup2;</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Density: ${item.density} g/cm&sup3;</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Axial tilt: ${item.axialTilt}&deg;</span>
                </li>
              </ul>
            </div>
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-satellite text-blue-400 mr-2"></i>
                Orbital Characteristics
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Perihelion</span>
                  <span id="planet-perihelion" class="font-semibold">${(item.perihelion / 1000000).toFixed(1)}M km</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Aphelion</span>
                  <span id="planet-aphelion" class="font-semibold">${(item.aphelion / 1000000).toFixed(1)}M km</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Eccentricity</span>
                  <span id="planet-eccentricity" class="font-semibold">${(item.eccentricity)}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Inclination</span>
                  <span id="planet-inclination" class="font-semibold">${item.inclination || "N/A"}&deg;</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Axial Tilt</span>
                  <span id="planet-axial-tilt" class="font-semibold">${item.axialTilt.toFixed(2)}&deg;</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Avg Temperature</span>
                  <span id="planet-temp" class="font-semibold">${item.avgTemp}&deg;C</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Escape Velocity</span>
                  <span id="planet-escape" class="font-semibold">${(item.escape / 1000).toFixed(2)} km/s</span>
                </div>
              </div>
            </div>
            <button class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
              <i class="fas fa-book mr-2"></i>Learn More
            </button>
          </div>
        </div>
    `;

  document.querySelector("#planet-details-container").innerHTML = cartona;
}


